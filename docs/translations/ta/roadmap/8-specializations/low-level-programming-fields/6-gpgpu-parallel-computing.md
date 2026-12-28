#### 6. GPGPU & Parallel Computing

Graphics processor ஒரே நேரத்துல நிறைய operations செய்யக்கூடிய விதமா design பண்ணப்பட்டது. அந்த operations image உருவாக்குறதா இருக்கணும்னு இல்ல. [GPGPU](https://en.wikipedia.org/wiki/General-purpose_computing_on_graphics_processing_units), அதாவது [GPU](https://en.wikipedia.org/wiki/Graphics_processing_unit)-ல general-purpose computation, இதைப் பயன்படுத்துது. உதாரணத்துக்கு image-ல ஒவ்வொரு pixel-வோட calculation-க்கு அந்த pixel data மட்டும் தேவைப்படுதுன்னா ஒவ்வொரு pixel-ஆ வரிசையா கணக்கிட வேண்டியதில்லை. வேலையைப் பிரிச்சு parallel-ஆ execute பண்ணலாம். Simulations, machine learning-ல இதே மாதிரி problems வரும்; ஆனா எல்லா algorithms-ஐயும் இப்படி பிரிக்க முடியாது.

[CUDA](https://en.wikipedia.org/wiki/CUDA), [OpenCL](https://en.wikipedia.org/wiki/OpenCL), SYCL, HIP மாதிரியான tools C++-கூட பயன்படும். [threads](https://en.wikipedia.org/wiki/Thread_(computing)), kernels, [shared memory](https://en.wikipedia.org/wiki/Shared_memory), [memory bandwidth](https://en.wikipedia.org/wiki/Memory_bandwidth) தெரிஞ்சுக்கோங்க. Calculations பண்ண நிறைய processing units இருந்தாலே program வேகமா ஆகிடாது. அவற்றுக்கு data சீக்கிரம் கொடுக்க முடியலனா calculation பண்ணுறதைவிட data வர்றதுக்காக காத்திருக்கவே நேரம் போகும்.

**Resources**

- **[Awesome GPGPU](https://github.com/jslee02/awesome-gpgpu)**
- **[Before GPU Engineering](https://before-gpu-engineering.github.io/BEFORE-GPU-ENGINEERING/toc.html)**
- **[Awesome GPU](https://github.com/Jokeren/Awesome-GPU)**

**Communities**

- **[r/CUDA](https://www.reddit.com/r/CUDA/)**
- **[NVIDIA CUDA Developer Forums](https://forums.developer.nvidia.com/c/accelerated-computing/cuda/206)**
- **[Khronos OpenCL Forum](https://community.khronos.org/c/opencl/14)**
