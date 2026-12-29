### Reading Documentation and Source Code

Suppose you've used `fread` to read from a file and now need to tell whether you've reached the end. The tutorial that introduced the function may have covered a successful read. The documentation can tell you what its return value counts and how to distinguish end-of-file from an error.

On Linux, manual pages are a good place to find this kind of detail. `man 2 read` describes the `read` system call, while `man 3 printf` describes the `printf` library function. Check which platform and version a page applies to when you're relying on a particular behavior.

Source code is useful when you want to know how something works internally. **Start with a function you've used before.** Follow its calls to see where it keeps its data and what it does when an operation fails. You can write a small program around that function to check your understanding.