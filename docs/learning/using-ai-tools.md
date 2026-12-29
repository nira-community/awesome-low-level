### Using AI Tools

When you're debugging, an AI tool can suggest code that seems to fix the problem. Spend a little time first finding the smallest input that shows the issue and seeing where the program goes wrong. That gives you something concrete to check against the tool's explanation.

You can ask an AI tool to explain an error message, describe a concept in another way, or help you find documentation. If the answer depends on an [API](https://en.wikipedia.org/wiki/API), a language standard, or a platform detail, **check the relevant documentation**.

Once you have a suggested fix, work out why it changes the behavior and test it on your own code. If you'd like to practice debugging, ask for a hint and use it to investigate the problem yourself.

In C, code can compile and produce the output you expected while still using memory incorrectly. Test generated code with the warnings and sanitizers in [How to Stay Safe in C](../fundamentals/c/safety.md). For unfamiliar functions, check the [documentation](reading-documentation-and-source-code.md) and try a small example so you can see how each part behaves.