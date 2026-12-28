### Getting Unstuck

When your program does something unexpected, it can be tempting to change a few things until it works. Try to narrow down the problem first. If a function returns the wrong value, for instance, check whether it's actually receiving the values you expect. You might find that the problem occurs before the function is even called, which saves you from looking through the rest of its implementation.

See if you can reproduce the problem with simpler input or with some unrelated parts of the program removed. You can even write a small program just to test the bit of code that's causing trouble. If you're dealing with pointers, memory or function calls, a debugger comes in quite handy since you can inspect what's happening while the program is running. See [Building and Debugging C Programs](../roadmap/build-and-debug-c.md) for a few examples.

Sometimes it helps to get another person to look at the problem. When asking, explain what you're trying to do, what you expected to happen and what you've tried so far. Include the smallest amount of code needed to reproduce it along with any relevant error messages and build settings. You may actually find the problem yourself while preparing the example. If someone suggests a fix, try to understand why it works and check it against your own program.

**Resources**

- **[A Debugging Manifesto](https://jvns.ca/blog/2022/12/08/a-debugging-manifesto/)**
- **[Debugging and Profiling](https://missing.csail.mit.edu/2026/debugging-profiling/)**
- **[How to Create a Minimal, Reproducible Example](https://stackoverflow.com/help/minimal-reproducible-example)**
