from fastapi import FastAPI
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware
from pydantic_ai import Agent
from dotenv import load_dotenv
import replicate
from typing import Optional, Dict
import os

load_dotenv()
app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class TopicRequest(BaseModel):
    topic: str
class SocialMediaPost(BaseModel):
    caption: str
    hashtags: list[str]
    platform_post: dict[str, str]
    images: Optional[Dict[str, Optional[str]]] = None 

os.environ["OPENAI_API_KEY"] = os.getenv("OPENAI_API_KEY")
os.environ["REPLICATE_API_TOKEN"] = os.getenv("REPLICATE_API_TOKEN")

agent = Agent("openai:gpt-4o")
async def generate_image(prompt: str):
    try:
       
        output = replicate.run(
            "stability-ai/stable-diffusion:ac732df83cea7fff18b8472768c88ad041fa750ff7682a21affe81863cbe77e4",  
            input={
                "prompt": prompt,
                "width": 512,
                "height": 512,
                "num_inference_steps": 25
            }
        )

        
        if isinstance(output, list) and len(output) > 0:
            return str(output[0])
        return str(output)
    except Exception as e:
        print("Error generating image:", e)
        return None


@app.post("/generate", response_model=SocialMediaPost)
async def generate_social_post(data: TopicRequest):
    topic = data.topic.capitalize()

    instagram_res = await agent.run(
       
     f"""  Create a trendy and engaging Instagram caption about the topic '{topic}'.
    The caption should be 4–5 lines long and sound natural and conversational.
    Add emojis that fit the mood and make it visually appealing.
    Include relevant hashtags organically within the text (not all at the end).
    Keep the tone modern, positive, and shareable.
    """

    )
    twitter_res = await agent.run(
       
     f"Write a short, witty, and impactful tweet about '{topic}'. "
    f"Keep it under 280 characters. Include a single relevant emoji and one powerful hashtag that fits naturally in the sentence. "
    f"The tone should be engaging, clever, and suitable for Twitter audiences who like concise but memorable content."
    )
    facebook_res = await agent.run(
        f"Write a longer, engaging Facebook post about '{topic}', include storytelling and 2 emojis, no more than 5 lines."
    )

    instagram_text = instagram_res.output
    twitter_text = twitter_res.output
    facebook_text = facebook_res.output

    instagram_image = await generate_image(f"artistic, modern Instagram-style image about {topic}")
    twitter_image = await generate_image(f"minimal, clean Twitter visual concept about {topic}")
    facebook_image = await generate_image(f"friendly, storytelling Facebook post visual about {topic}")
    hashtags = [
        f"#{topic.replace(' ', '')}",
        "#Trending",
        "#Inspiration",
        "#StayUpdated"
    ]

    return SocialMediaPost(
        caption=instagram_text,
        hashtags=hashtags,
        platform_post={
            "instagram": instagram_text,
            "twitter": twitter_text,
            "facebook": facebook_text
        },
        images={
            "instagram": instagram_image,
            "twitter": twitter_image,
            "facebook": facebook_image
        }

    )
