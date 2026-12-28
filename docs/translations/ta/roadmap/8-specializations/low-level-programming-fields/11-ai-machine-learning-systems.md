#### 11. AI & Machine Learning Systems

Machine learning model-ல ஒரு matrix multiplication நடக்குதுன்னா அதுக்கான calculation actual hardware-ல தான் செய்யப்படணும். அதுக்கு பின்னாடி இருக்கிற software தான் AI systems programming. Matrices-ஐ memory-ல எப்படி store பண்ணணும், CPU, GPU அல்லது accelerator-ல இருக்கிற processing units-க்கு வேலையை எப்படி பிரிக்கணும்னு runtime முடிவு பண்ணும். பெரிய model train அல்லது run பண்ணும்போது memory, bandwidth-ஐ பயன்படுத்துற விதத்தால performance ரொம்ப மாறலாம்.

Runtimes-வோட native parts-க்கு C, C++; GPU kernels-க்கு CUDA, HIP, Triton பயன்படுத்தலாம். Tensor operations, [SIMD](https://en.wikipedia.org/wiki/Single_instruction,_multiple_data), quantization, memory management, compiler optimizations போன்ற topics வரும். PyTorch, ONNX Runtime, llama.cpp projects-ல இவை எப்படி பயன்படுது என்று பார்க்கலாம். [GPGPU and parallel computing](6-gpgpu-parallel-computing.md), [compiler development](3-compilers-interpreters.md)-ல படிக்கிற நிறைய concepts இந்த field-க்கும் பொருந்தும்.

**Resources**

Resources பின்னாடி சேர்க்கப்படும்.

**Communities**

- **[PyTorch Developer Discussions](https://dev-discuss.pytorch.org/)**
- **[llama.cpp Discussions](https://github.com/ggml-org/llama.cpp/discussions)**
- **[Hugging Face Forums](https://discuss.huggingface.co/)**
