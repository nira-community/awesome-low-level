### Using AI Tools

Suppose you've been trying to understand why a program fails when it runs. An AI tool can often suggest an explanation, but it may also give you a replacement program that appears to work without telling you much about the original problem. If you're learning, try to establish what is failing before asking for help so that you have something to check its answer against.

AI tools can be quite useful for explaining concepts, interpreting error messages, pointing out possible mistakes in your reasoning, or helping you find relevant documentation. They can also answer questions about syntax or an [API](https://en.wikipedia.org/wiki/API). Treat those answers as starting points rather than documentation in their own right, particularly when the answer depends on a language standard or a particular machine.

If a tool suggests a fix, work out why it should fix the problem and test that it actually does. You can even ask for a hint rather than the solution. What you want to take away from the exercise is the ability to recognize and diagnose a similar problem the next time it occurs, not simply a piece of code that gets you past it.

This is especially important in C, where a program can compile and appear to work even when it uses memory incorrectly or relies on undefined behavior. An AI-generated example isn't exempt from those problems. Try the compiler warnings and sanitizers discussed in [How to Stay Safe in C](../fundamentals/c/safety.md), and check unfamiliar functions against the [documentation](reading-documentation-and-source-code.md). If you can't explain how a piece of code works, break it into smaller parts and investigate them before relying on it.

**Resources**

- **[Review AI-Generated Code](https://docs.github.com/en/copilot/tutorials/review-ai-generated-code)**: practical advice on checking suggested code, dependencies, and program behavior.
