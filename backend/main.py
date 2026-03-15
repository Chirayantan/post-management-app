from fastapi import FastAPI, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List


app = FastAPI()

# IMPORTANT: This allows your React frontend to communicate with this API
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)


# Data structure definition
class Post(BaseModel):
    id: int
    title: str
    body: str


# Our "Database" (Temporary in-memory list)
db_posts = [
    {"id": 1, "title": "First Post", "body": "This is a sample post."}
]


# Route 1: Get all posts
@app.get("/posts", response_model=List[Post])
def get_posts():
    return db_posts


# Route 2: Create a new post
@app.post("/posts", status_code=status.HTTP_201_CREATED)
def create_post(post: Post):
    db_posts.append(post.dict())
    return post


# Route 3: Delete a post
@app.delete("/posts/{post_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_post(post_id: int):
    global db_posts
    # Check if post exists before deleting
    if not any(p['id'] == post_id for p in db_posts):
        raise HTTPException(status_code=404, detail="Post not found")

    db_posts = [p for p in db_posts if p['id'] != post_id]
    return None
