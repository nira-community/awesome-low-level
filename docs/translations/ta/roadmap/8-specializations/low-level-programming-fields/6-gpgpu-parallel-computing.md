#### 6. GPGPU & Parallel Computing

Graphics processor ஒரே நேரத்தில் நிறைய operations செய்யக்கூடிய விதமாக design செய்யப்பட்டது. அந்த operations image உருவாக்குவதாக இருக்க வேண்டியதில்லை. [GPGPU](https://en.wikipedia.org/wiki/General-purpose_computing_on_graphics_processing_units), அதாவது [GPU](https://en.wikipedia.org/wiki/Graphics_processing_unit)-இல் general-purpose computation, இதைப் பயன்படுத்துகிறது. உதாரணத்திற்கு image-இல் ஒவ்வொரு pixel-இன் calculation-க்கு அந்த pixel data மட்டும் தேவைப்படுகிறது என்றால் ஒவ்வொரு pixel-ஆக வரிசையாக கணக்கிட வேண்டியதில்லை. வேலையைப் பிரித்து parallel-ஆக execute செய்யலாம். Simulations, machine learning-இல் இதே போன்ற சிக்கல்கள் வரும்; ஆனால் அனைத்து algorithms-ஐயும் இப்படி பிரிக்க முடியாது.

[CUDA](https://en.wikipedia.org/wiki/CUDA), [OpenCL](https://en.wikipedia.org/wiki/OpenCL), SYCL, HIP போன்ற tools C++-உடன் பயன்படும். [threads](https://en.wikipedia.org/wiki/Thread_(computing)), kernels, [shared memory](https://en.wikipedia.org/wiki/Shared_memory), [memory bandwidth](https://en.wikipedia.org/wiki/Memory_bandwidth) தெரிந்துகொள்ளுங்கள். Calculations செய்ய நிறைய processing units இருந்தாலே program வேகமாக ஆகிவிடாது. அவற்றுக்கு data விரைவாக கொடுக்க முடியாவிட்டால் calculation செய்வதைவிட data வருவதற்காக காத்திருக்கவே நேரம் செலவாகும்.

**Resources**

- **[Awesome GPGPU](https://github.com/jslee02/awesome-gpgpu)**
- **[Before GPU Engineering](https://before-gpu-engineering.github.io/BEFORE-GPU-ENGINEERING/toc.html)**
- **[Awesome GPU](https://github.com/Jokeren/Awesome-GPU)**

**Communities**

- **[r/CUDA](https://www.reddit.com/r/CUDA/)**
- **[NVIDIA CUDA Developer Forums](https://forums.developer.nvidia.com/c/accelerated-computing/cuda/206)**
- **[Khronos OpenCL Forum](https://community.khronos.org/c/opencl/14)**
