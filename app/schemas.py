from pydantic import BaseModel


class StudentCreate(BaseModel):
    name: str
    email: str
    career: str


class StudentUpdate(BaseModel):
    name: str
    email: str
    career: str
