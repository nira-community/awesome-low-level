#### 11. AI Systems Programming

AI systems programming deals with the underlying software responsible for running machine learning models on CPUs, GPUs and other accelerators. When performing a matrix multiplication in a neural network, for example, the runtime has to consider how the data is stored and how to distribute the calculation among the available processing units. These considerations become important when you are training or running larger models where memory and bandwidth may be limited.

C and C++ are often used for native runtimes, while GPU kernels are commonly written using CUDA, HIP or Triton. Some of the concepts you'll come across are tensor operations, [SIMD](https://en.wikipedia.org/wiki/Single_instruction,_multiple_data), quantization, memory management and compiler optimizations. Have a look at projects like PyTorch, ONNX Runtime and llama.cpp to see how these are used in practice. There's quite a bit of overlap with [GPGPU and parallel computing](6-gpgpu-parallel-computing.md) as well as [compiler development](3-compilers-interpreters.md).

**Resources**

To be added soon.

**Communities**

- **[PyTorch Developer Discussions](https://dev-discuss.pytorch.org/)**
- **[llama.cpp Discussions](https://github.com/ggml-org/llama.cpp/discussions)**
- **[Hugging Face Forums](https://discuss.huggingface.co/)**
