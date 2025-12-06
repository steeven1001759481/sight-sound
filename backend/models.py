# backend/models.py
from typing import Optional
from pydantic import BaseModel, Field
from pydantic import ConfigDict


class MovieBase(BaseModel):
    rank: int
    title: str
    year: int
    country: str
    director: str
    watched: bool = False


class Movie(MovieBase):
    # Expose Mongo's `_id` as a string `id` field
    id: str = Field(alias="_id")

    model_config = ConfigDict(
        populate_by_name=True,
    )


class MovieUpdate(BaseModel):
    watched: Optional[bool] = None
