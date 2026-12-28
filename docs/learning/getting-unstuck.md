### Getting Unstuck

When a program does not behave as expected, you can spend quite a lot of time changing parts of the code without really knowing where the problem lies. Take a function that returns the wrong value, for example. Before going through the entire implementation of that function, check whether the arguments being passed to it are actually the ones you expect. If they are wrong, you already know there is something earlier in the program you need to investigate.

It is often easier to work out the cause of a bug when you can reproduce it with a smaller piece of code. Try removing parts of the program that have nothing to do with the problem, or see if you can reproduce it with a particular input. A debugger is especially useful when dealing with things such as pointers and function calls, since it lets you inspect the values involved at different points in the execution of the program. See [Building and Debugging C Programs](../roadmap/build-and-debug-c.md) for some examples.

If you decide to ask someone for help, give them enough information to understand the problem. Explain what you were trying to do, what you expected the program to do and what actually happened. Include the relevant build settings, error messages and enough code for someone else to reproduce the issue. Sometimes the process of reducing the problem to a small example is enough for you to discover what is wrong with it. If someone does provide a fix, make sure you understand why that fix works and test it on your program.

**Resources**

- **[A Debugging Manifesto](https://jvns.ca/blog/2022/12/08/a-debugging-manifesto/)**
- **[Debugging and Profiling](https://missing.csail.mit.edu/2026/debugging-profiling/)**
- **[How to Create a Minimal, Reproducible Example](https://stackoverflow.com/help/minimal-reproducible-example)**
