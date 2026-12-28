#### 11. AI Systems Programming

AI systems programming deals with the software underneath the machine learning models you are working with. When a model performs a matrix multiplication, for example, the operation still has to be implemented on the actual hardware. The runtime needs to decide how the matrices are stored in memory and how the work is distributed across the processing units on the CPU, GPU or other accelerator. When training or running a large model, the way we use the available memory and bandwidth can have a considerable effect on performance.

C and C++ are commonly used for the native parts of runtimes, and CUDA, HIP and Triton can be used for GPU kernels. Subjects you are likely to encounter include tensor operations, [SIMD](https://en.wikipedia.org/wiki/Single_instruction,_multiple_data), quantization, memory management and compiler optimizations. Projects such as PyTorch, ONNX Runtime and llama.cpp provide interesting examples of where these things are used. Much of the material in [GPGPU and parallel computing](6-gpgpu-parallel-computing.md) as well as [compiler development](3-compilers-interpreters.md) is relevant to this area.

**Resources**

To be added soon.

**Communities**

- **[PyTorch Developer Discussions](https://dev-discuss.pytorch.org/)**
- **[llama.cpp Discussions](https://github.com/ggml-org/llama.cpp/discussions)**
- **[Hugging Face Forums](https://discuss.huggingface.co/)**
