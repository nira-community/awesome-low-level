#### 6. GPGPU & Parallel Computing

GPU முதலில் graphics கணக்கீடுகளுக்காக அதிகமான operations-ஐ parallel-ஆகச் செய்யும் வகையில் வடிவமைக்கப்பட்டது. ஆனால் அந்தக் கணக்கீடுகள் image உருவாக்குவதற்கு மட்டுமே பயன்பட வேண்டியதில்லை. இதைத்தான் [GPGPU](https://en.wikipedia.org/wiki/General-purpose_computing_on_graphics_processing_units), அதாவது [GPU](https://en.wikipedia.org/wiki/Graphics_processing_unit) மூலம் பொதுவான கணக்கீடுகள் செய்வது என்று குறிப்பிடுகிறோம். உதாரணமாக ஒரு image-இன் ஒவ்வொரு pixel-க்கும் அந்த pixel-இன் data மட்டும் தேவைப்பட்டால் எல்லாவற்றையும் வரிசையாகக் கணக்கிட வேண்டியதில்லை. வேலையைப் பிரித்து parallel-ஆகக் கணக்கிடலாம். Simulations, machine learning ஆகியவற்றிலும் இதுபோன்ற வேலைகள் உள்ளன. ஆனால் அனைத்து algorithms-ஐயும் இப்படிப் பிரிக்க முடியாது.

[CUDA](https://en.wikipedia.org/wiki/CUDA), [OpenCL](https://en.wikipedia.org/wiki/OpenCL), SYCL, HIP போன்ற tools C++-உடன் பயன்படுத்தப்படுகின்றன. [threads](https://en.wikipedia.org/wiki/Thread_(computing)), kernels, [shared memory](https://en.wikipedia.org/wiki/Shared_memory), [memory bandwidth](https://en.wikipedia.org/wiki/Memory_bandwidth) பற்றிப் படியுங்கள். நிறைய processing units இருந்தாலேயே program வேகமாக இயங்கும் என்றில்லை. அவற்றுக்குத் தேவையான data-வை memory-இலிருந்து போதிய வேகத்தில் அனுப்ப முடியாவிட்டால் கணக்கிடுவதைவிட data-வுக்காகக் காத்திருப்பதிலேயே நேரம் செலவாகும்.

**Resources**

- **[Awesome GPGPU](https://github.com/jslee02/awesome-gpgpu)**
- **[Before GPU Engineering](https://before-gpu-engineering.github.io/BEFORE-GPU-ENGINEERING/toc.html)**
- **[Awesome GPU](https://github.com/Jokeren/Awesome-GPU)**

**Communities**

- **[r/CUDA](https://www.reddit.com/r/CUDA/)**
- **[NVIDIA CUDA Developer Forums](https://forums.developer.nvidia.com/c/accelerated-computing/cuda/206)**
- **[Khronos OpenCL Forum](https://community.khronos.org/c/opencl/14)**
