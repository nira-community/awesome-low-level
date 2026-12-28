#### 6. GPGPU & Parallel Computing

GPU முதலில் graphics கணக்கீடுகளுக்காக, அதிகமான operations-ஐ ஒரே நேரத்தில் parallel-ஆகச் செய்யும் வகையில் உருவாக்கப்பட்டது. ஆனால் அந்தக் கணக்கீடுகள் image உருவாக்குவதற்கு மட்டும்தான் பயன்பட வேண்டும் என்று இல்லை. இதைத்தான் [GPGPU](https://en.wikipedia.org/wiki/General-purpose_computing_on_graphics_processing_units) — அதாவது [GPU](https://en.wikipedia.org/wiki/Graphics_processing_unit) மூலம் பொதுவான கணக்கீடுகளைச் செய்வது — என்கிறோம். உதாரணமாக, ஒரு image-இன் ஒவ்வொரு pixel-க்கும் அந்த pixel-இன் data மட்டும் போதும் என்றால், எல்லாவற்றையும் ஒவ்வொன்றாக வரிசையில் கணக்கிட வேண்டியதில்லை. வேலையைப் பிரித்து parallel-ஆகச் செய்யலாம். Simulations, machine learning போன்றவற்றிலும் இதே மாதிரியான வேலைகள் நிறைய உண்டு. ஆனால் எல்லா algorithms-ஐயும் இப்படிப் பிரிக்க முடியாது.

C++-உடன் [CUDA](https://en.wikipedia.org/wiki/CUDA), [OpenCL](https://en.wikipedia.org/wiki/OpenCL), SYCL, HIP போன்ற tools பயன்படுகின்றன. [threads](https://en.wikipedia.org/wiki/Thread_(computing)), kernels, [shared memory](https://en.wikipedia.org/wiki/Shared_memory), [memory bandwidth](https://en.wikipedia.org/wiki/Memory_bandwidth) பற்றிப் படியுங்கள். நிறைய processing units இருந்தாலே program வேகமாக ஓடிவிடும் என்று சொல்ல முடியாது. அவற்றுக்குத் தேவையான data-வை memory-இல் இருந்து போதுமான வேகத்தில் கொண்டுவர முடியாவிட்டால், கணக்கிடுவதைவிட data-வுக்காகக் காத்திருப்பதில்தான் அதிக நேரம் போய்விடும்.

**Resources**

- **[Awesome GPGPU](https://github.com/jslee02/awesome-gpgpu)**
- **[Before GPU Engineering](https://before-gpu-engineering.github.io/BEFORE-GPU-ENGINEERING/toc.html)**
- **[Awesome GPU](https://github.com/Jokeren/Awesome-GPU)**

**Communities**

- **[r/CUDA](https://www.reddit.com/r/CUDA/)**
- **[NVIDIA CUDA Developer Forums](https://forums.developer.nvidia.com/c/accelerated-computing/cuda/206)**
- **[Khronos OpenCL Forum](https://community.khronos.org/c/opencl/14)**
