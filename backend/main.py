# backend/main.py
from typing import List, Optional

from fastapi import FastAPI, HTTPException, Depends
from fastapi.middleware.cors import CORSMiddleware
from bson import ObjectId

from database import get_movie_collection
from models import Movie, MovieBase, MovieUpdate

app = FastAPI(title="BFI Greatest Films Checklist API")

# Adjust this for your frontend URL
origins = [
    "http://localhost:5173",
    "http://localhost:3000",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


def serialize_movie(doc) -> dict:
    """
    Convert Mongo document to a JSON-serializable dict with string _id.
    """
    if not doc:
        return doc
    doc["_id"] = str(doc["_id"])
    return doc


def get_collection():
    return get_movie_collection()


@app.get("/movies", response_model=List[Movie])
async def list_movies(
    watched: Optional[bool] = None,
    search: Optional[str] = None,
    collection=Depends(get_collection),
):
    query = {}
    if watched is not None:
        query["watched"] = watched
    if search:
        query["title"] = {"$regex": search, "$options": "i"}

    cursor = collection.find(query).sort("rank", 1)
    movies = await cursor.to_list(length=1000)

    # Convert ObjectId to string
    return [serialize_movie(m) for m in movies]



@app.get("/movies/{movie_id}", response_model=Movie)
async def get_movie(movie_id: str, collection=Depends(get_collection)):
    if not ObjectId.is_valid(movie_id):
        raise HTTPException(status_code=400, detail="Invalid movie id")

    doc = await collection.find_one({"_id": ObjectId(movie_id)})
    if not doc:
        raise HTTPException(status_code=404, detail="Movie not found")
    return serialize_movie(doc)



@app.patch("/movies/{movie_id}", response_model=Movie)
async def update_movie(movie_id: str, movie_update: MovieUpdate, collection=Depends(get_collection)):
    if not ObjectId.is_valid(movie_id):
        raise HTTPException(status_code=400, detail="Invalid movie id")

    update_data = {k: v for k, v in movie_update.model_dump(exclude_unset=True).items()}
    if not update_data:
        raise HTTPException(status_code=400, detail="Nothing to update")

    result = await collection.find_one_and_update(
        {"_id": ObjectId(movie_id)},
        {"$set": update_data},
        return_document=True,
    )

    if not result:
        raise HTTPException(status_code=404, detail="Movie not found")
    return serialize_movie(result)



@app.post("/movies", response_model=Movie)
async def create_movie(movie: MovieBase, collection=Depends(get_collection)):
    doc = movie.model_dump()
    res = await collection.insert_one(doc)
    created = await collection.find_one({"_id": res.inserted_id})
    return serialize_movie(created)
