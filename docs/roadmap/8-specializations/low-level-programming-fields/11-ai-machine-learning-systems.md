#### 11. AI Systems Programming

AI systems programming concerns the software that makes machine learning models run efficiently on CPUs, GPUs, and other accelerators. When a neural network performs a matrix multiplication, for example, the runtime has to manage how the data is stored in memory and how the computation is divided among processing units. These concerns become particularly important when training or running large models with limited memory and bandwidth.

C and C++ are common in native runtimes, while CUDA, HIP, and Triton are used for GPU kernels. You'll encounter tensor operations, [SIMD](https://en.wikipedia.org/wiki/Single_instruction,_multiple_data), quantization, memory management, and compiler optimizations. Projects such as PyTorch, ONNX Runtime, and llama.cpp illustrate how these techniques are used in practice. The field shares many concepts with [GPGPU and parallel computing](6-gpgpu-parallel-computing.md) and [compiler development](3-compilers-interpreters.md).

**Resources**

- **[PyTorch Compiler](https://docs.pytorch.org/docs/stable/user_guide/torch_compiler/torch.compiler.html)**
- **[Triton Documentation](https://triton-lang.org/main/)**
- **[ONNX Runtime Performance](https://onnxruntime.ai/docs/performance/)**
- **[MLIR](https://mlir.llvm.org/)**

**Communities**

- **[PyTorch Developer Discussions](https://dev-discuss.pytorch.org/)**
- **[llama.cpp Discussions](https://github.com/ggml-org/llama.cpp/discussions)**
- **[Hugging Face Forums](https://discuss.huggingface.co/)**
