#### 11. AI Systems Programming

Take a matrix multiplication in a machine learning model. To run it, software has to decide how to store the matrices and how to distribute the calculation across the CPU, GPU, or another accelerator. For large models, the way the runtime uses **memory and bandwidth** can make a substantial difference to the cost of training or running the model.

C and C++ are common in the native parts of runtimes. CUDA, HIP, and Triton are options for GPU kernels. You'll see tensor operations, [SIMD](https://en.wikipedia.org/wiki/Single_instruction,_multiple_data), quantization, memory management, and compiler optimization in projects such as PyTorch, ONNX Runtime, and llama.cpp. The sections on [GPGPU and parallel computing](6-gpgpu-parallel-computing.md) and [compiler development](3-compilers-interpreters.md) cover ideas that also come up here.

**Resources**

To be added soon.

**Communities**

- **[PyTorch Developer Discussions](https://dev-discuss.pytorch.org/)**
- **[llama.cpp Discussions](https://github.com/ggml-org/llama.cpp/discussions)**
- **[Hugging Face Forums](https://discuss.huggingface.co/)**
