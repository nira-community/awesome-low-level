#### 11. AI & Machine Learning Systems

Machine learning model-இல் ஒரு matrix multiplication நடக்கிறது என்றால் அதற்கான calculation உண்மையான hardware-இல் தான் செய்யப்பட வேண்டும். அதற்கு பின்னர் இருக்கும் software தான் AI systems programming. Matrices-ஐ memory-இல் எப்படி store செய்ய வேண்டும், CPU, GPU அல்லது accelerator-இல் இருக்கும் processing units-க்கு வேலையை எப்படி பிரிக்க வேண்டும் என்று runtime முடிவு செய்யும். பெரிய model train அல்லது run செய்யும்போது memory, bandwidth-ஐ பயன்படுத்தும் விதத்தால performance மிகவும் மாறலாம்.

Runtimes-இன் native பகுதிகளுக்கு C, C++; GPU kernels-க்கு CUDA, HIP, Triton பயன்படுத்தலாம். Tensor operations, [SIMD](https://en.wikipedia.org/wiki/Single_instruction,_multiple_data), quantization, memory management, compiler optimizations போன்ற தலைப்புகள் வரும். PyTorch, ONNX Runtime, llama.cpp projects-இல் இவை எப்படி பயன்படுகிறது என்று பார்க்கலாம். [GPGPU and parallel computing](6-gpgpu-parallel-computing.md), [compiler development](3-compilers-interpreters.md)-இல் படிக்கும் நிறைய கருத்துகள் இந்தத் துறைக்கும் பொருந்தும்.

**Resources**

Resources பின்னர் சேர்க்கப்படும்.

**Communities**

- **[PyTorch Developer Discussions](https://dev-discuss.pytorch.org/)**
- **[llama.cpp Discussions](https://github.com/ggml-org/llama.cpp/discussions)**
- **[Hugging Face Forums](https://discuss.huggingface.co/)**
