#### 11. AI Systems Programming

When a machine learning model multiplies two matrices, what actually runs on the hardware? AI systems programmers work on the runtimes and libraries that carry out operations like this one. They decide how to lay out the matrices in memory and divide the work across a CPU, GPU or other accelerator. When training a large model or running it on new inputs, moving data between memory and the processor can take as much attention as the arithmetic itself.

You'll often find C and C++ in the native parts of a runtime and CUDA, HIP or Triton in GPU kernels. To see how tensor operations, [SIMD](https://en.wikipedia.org/wiki/Single_instruction,_multiple_data), quantization, memory management and compiler optimizations fit together, look at projects such as PyTorch, ONNX Runtime and llama.cpp. The sections on [GPGPU and parallel computing](6-gpgpu-parallel-computing.md) and [compiler development](3-compilers-interpreters.md) cover many of the techniques these projects use.

**Resources**

To be added soon.

**Communities**

- **[PyTorch Developer Discussions](https://dev-discuss.pytorch.org/)**
- **[llama.cpp Discussions](https://github.com/ggml-org/llama.cpp/discussions)**
- **[Hugging Face Forums](https://discuss.huggingface.co/)**
