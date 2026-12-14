import re
from fastapi import APIRouter, HTTPException, status
from tokenizer_api.schemas import TokenizerRequest, TokenizerResponse

router = APIRouter(prefix="/api/v1/tokenizer", tags=["Tokenizer"])

sentence = ""

@router.get("/")
def get_word():
    return {
        "message": "This is your word"
    }
    
@router.post("/", response_model=TokenizerResponse, status_code=status.HTTP_201_CREATED)
def post_word(payload: TokenizerRequest):
    words = re.split(r"[., ]", payload.text);
    characters = 0;
    for letter in payload.text:
        characters += 1;
    return {
        "words": words,
        "characters": characters,
        "no_of_words": len(words),
        "original_text": payload.text
    }

