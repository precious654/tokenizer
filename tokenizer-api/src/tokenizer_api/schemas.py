from pydantic import BaseModel, Field
from typing import Optional

class TokenizerRequest(BaseModel):
    text: str = Field(..., description="The input text to be tokenized.")
    
class TokenizerResponse(BaseModel):
    words: list[str] = Field(..., description="The list of words generated from the input text.")
    no_of_words: int = Field(..., description="The total number of words")
    characters: int = Field(..., description="The total number of characters in the input text.")
    original_text: Optional[str] = Field(None, description="The original input text.")