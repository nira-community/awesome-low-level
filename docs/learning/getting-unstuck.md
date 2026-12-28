### Getting Unstuck

Suppose a function returns the wrong value. Before you start changing its implementation, check the arguments it received. If they're already wrong, follow the call back to the code that supplied them. If they're correct, step through the function until you find the first value that differs from what you expected.

Once you can reproduce the bug, try to find the smallest input that triggers it. Remove unrelated code a little at a time, checking after each change that the problem still occurs. A debugger can help you follow a pointer through several function calls and inspect the value it points to along the way. See [Building and Debugging C Programs](../roadmap/build-and-debug-c.md) for examples.

You may discover the cause while reducing the program to a small example. If you're still stuck, that example gives someone else a way to reproduce the problem. Explain what you expected, what happened instead and how you built the program. Include the relevant compiler options and exact error messages. When someone suggests a fix, check that you understand why it works and test it in the original program.

**Resources**

- **[A Debugging Manifesto](https://jvns.ca/blog/2022/12/08/a-debugging-manifesto/)**
- **[Debugging and Profiling](https://missing.csail.mit.edu/2026/debugging-profiling/)**
- **[How to Create a Minimal, Reproducible Example](https://stackoverflow.com/help/minimal-reproducible-example)**
