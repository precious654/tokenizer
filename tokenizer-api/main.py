from fastapi import FastAPI
from tokenizer_api.app.routes.tokenizer import router as tokenizer_router

app = FastAPI();
app.include_router(tokenizer_router);