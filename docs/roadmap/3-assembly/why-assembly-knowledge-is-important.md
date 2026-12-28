### Why Is Assembly Knowledge Important?

When you write a loop in C, the compiler decides how to translate it into machine instructions. It may rearrange the work or even eliminate the loop entirely. Reading the assembly lets you see which operations remain, how the program passes arguments to functions and when it accesses memory.

Consider the timing puzzle in [this Stack Overflow discussion](https://stackoverflow.com/questions/11227809/why-is-conditional-processing-of-a-sorted-array-faster-than-of-an-unsorted-array). A program processed a sorted array much faster than an unsorted array containing the same values. It visited the same number of elements and applied the same test to each one. Why should their order matter?

One explanation is [branch prediction](https://en.wikipedia.org/wiki/Branch_predictor). While the CPU waits for the result of a comparison, it predicts which path the branch will take and starts executing instructions along that path. If it guesses wrong, it has to discard some of that work. In a sorted array, a test against a fixed threshold changes from false to true at most once as the loop advances. In a shuffled array, the outcome can be much harder to predict.

Before attributing a timing difference to branch prediction, check the assembly for your build. The compiler may have replaced the test with instructions that compute the result without branching on the data. In that case, you'll need another explanation.

Reading assembly also helps when you're debugging a crash. If an instruction tried to access an invalid address, check which registers it used to calculate that address. Their values may help you trace the problem back to a pointer or an array index in your source code.

For this kind of work, you can get a long way just by learning to [read what the compiler generates](read-what-the-compiler-writes.md). You can practice on your own C programs long before you're comfortable writing a whole function in assembly.
