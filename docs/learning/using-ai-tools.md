### Using AI Tools

If you're stuck on a bug, an AI tool might give you an explanation or even a working replacement program. The trouble with the latter is that you may still have no idea what was wrong with your original implementation. When using these tools to learn, try to narrow down the problem yourself first so that you have some way of assessing the answer you get.

AI tools can be quite useful for explaining concepts, interpreting error messages, pointing out possible mistakes in your reasoning, or helping you find relevant documentation. They can also answer questions about syntax or an [API](https://en.wikipedia.org/wiki/API). Treat those answers as starting points rather than documentation in their own right, particularly when the answer depends on a language standard or a particular machine.

When you get a suggested fix, take some time to understand it and test whether it actually addresses the problem. You could also ask for a hint instead of a complete solution. The next time you encounter something similar, you want to be able to recognize it and have some idea of how to go about debugging it.

Be particularly careful with AI-generated C code. It can compile and appear to work while accessing memory incorrectly or relying on undefined behavior. Use the compiler warnings and sanitizers covered in [How to Stay Safe in C](../fundamentals/c/safety.md), and look up unfamiliar functions in the [documentation](reading-documentation-and-source-code.md). If you're unsure how some of the code works, see if you can understand and test those parts individually before relying on it.
