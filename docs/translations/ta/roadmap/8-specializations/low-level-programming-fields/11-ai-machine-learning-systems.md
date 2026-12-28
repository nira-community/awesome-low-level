#### 11. AI & Machine Learning Systems

ஒரு machine learning model matrix multiplication செய்கிறது என்றால், அந்தக் கணக்கீட்டை hardware-இல் யாராவது செயல்படுத்தித்தானே ஆக வேண்டும்? AI systems programming அந்த அடிப்படை software-ஐ உருவாக்குவதுதான். Matrices memory-இல் எப்படி அமைந்திருக்க வேண்டும், CPU, GPU அல்லது accelerator-இல் உள்ள processing units-க்கு வேலையை எப்படிப் பிரிக்க வேண்டும் என்பதை runtime நிர்வகிக்கிறது. பெரிய model-ஐ train செய்யும்போது அல்லது run செய்யும்போது, கிடைக்கும் memory மற்றும் bandwidth-ஐ நாம் எப்படிப் பயன்படுத்துகிறோம் என்பது performance-ஐப் பெரிதாக மாற்றும்.

Runtimes-இன் native பகுதிகளுக்கு C, C++; GPU kernels-க்கு CUDA, HIP, Triton பயன்படுகின்றன. Tensor operations, [SIMD](https://en.wikipedia.org/wiki/Single_instruction,_multiple_data), quantization, memory management, compiler optimizations போன்ற கருத்துகளைப் படிக்கலாம். PyTorch, ONNX Runtime, llama.cpp போன்ற projects இதற்கு நடைமுறை உதாரணங்கள். [GPGPU and parallel computing](6-gpgpu-parallel-computing.md) மற்றும் [compiler development](3-compilers-interpreters.md) பகுதிகளில் உள்ள பல கருத்துகள் இங்கும் பொருந்தும்.

**Resources**

Resources பின்னர் சேர்க்கப்படும்.

**Communities**

- **[PyTorch Developer Discussions](https://dev-discuss.pytorch.org/)**
- **[llama.cpp Discussions](https://github.com/ggml-org/llama.cpp/discussions)**
- **[Hugging Face Forums](https://discuss.huggingface.co/)**
