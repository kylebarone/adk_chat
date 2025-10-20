# Agent definition
from google.adk.agents import Agent


agent = Agent(
    name="Assistant",
    model="gemini-2.0-flash-exp",
    instruction="You are a helpful AI assistant. Be concise and friendly.",
)