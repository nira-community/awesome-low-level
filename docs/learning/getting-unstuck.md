### Getting Unstuck

When a program isn't behaving as expected, resist the temptation to change several things at once and hope that one of them solves the problem. Start by working out what you expected the program to do and what it actually did. If a function returns an unexpected value, try to find out whether it received the right input in the first place. This gives you a smaller problem to investigate instead of having to consider the entire program at once.

Try to reproduce the problem consistently. You can use simpler input, temporarily remove unrelated functionality, or write a separate program to check one particular piece of behavior. A debugger is particularly useful when you're dealing with pointers, memory, or function calls, because it lets you examine the program while it runs. You'll find some practical examples in [Building and Debugging C Programs](../roadmap/build-and-debug-c.md).

There will also be times when it makes sense to ask someone else for help. When doing so, explain what you're trying to accomplish, what you expected to happen, and what you've already tried. If the problem involves code, include just enough code for someone to reproduce it, together with relevant error messages and build settings. Preparing that example sometimes helps you discover the problem yourself. If someone does offer a solution, take the time to understand why it works and test it against your own program.

**Resources**

- **[A Debugging Manifesto](https://jvns.ca/blog/2022/12/08/a-debugging-manifesto/)**: Julia Evans's advice on approaching bugs and understanding their causes.
- **[Debugging and Profiling](https://missing.csail.mit.edu/2026/debugging-profiling/)**: a lecture from MIT's Missing Semester covering practical debugging and performance tools.
- **[How to Create a Minimal, Reproducible Example](https://stackoverflow.com/help/minimal-reproducible-example)**: useful advice for isolating a problem before asking for help.
