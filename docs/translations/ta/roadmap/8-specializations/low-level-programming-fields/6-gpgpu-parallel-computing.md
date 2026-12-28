#### 6. GPGPU & Parallel Computing

graphics processors, ஒரு பெரிய எண்ணிக்கையிலான செயல்பாடுகளைப் பிரத்தியேகமாகச் செயல்படுத்தும் திறனுடன் வடிவமைக்கப்பட்டுள்ளன. இந்தத் திறன், செயல்பாடுகள் ஒரு படத்தை உருவாக்குவதோடு தொடர்புடையதாக இல்லாவிட்டாலும் பயனுள்ளதாக இருக்கும், இதுவே [GPGPU](https://en.wikipedia.org/wiki/General-purpose_computing_on_graphics_processing_units) அல்லது [GPU](https://en.wikipedia.org/wiki/Graphics_processing_unit)-இல் உள்ள பொது நோக்கக் computerத் திறன் (general-purpose computing) ஆகியவற்றின் முக்கிய நோக்கமாகும். ஒரு படத்தில் உள்ள ஒரு செயல்பாட்டைக் கருதுங்கள், அதில் ஒரு பிக்சலுக்கான கணக்கீட்டிற்கு அந்தக் குறிப்பிட்ட பிக்சலுக்கான data மட்டுமே தேவைப்படுகிறது. அனைத்து பிக்சல்களுக்கான செயல்பாடுகளையும் ஒன்றன்பின் ஒன்றாகச் பண்ண வேண்டிய அவசியமில்லை, எனவே அவற்றைப் பிரித்து இணையாகச் பண்ணலாம். சிமுலேஷன்கள் மற்றும் இயந்திரக் கற்றலில் இதேபோன்ற problemகள் எழுகின்றன, இருப்பினும் எல்லா algorithms-களையும் இந்த முறையில் பிரிக்க முடியாது.

இங்கு பொதுவாப் பயன்படுத்தப்படும் கருவிகளில் [CUDA](https://en.wikipedia.org/wiki/CUDA), [OpenCL](https://en.wikipedia.org/wiki/OpenCL), SYCL மற்றும் HIP ஆகியவை அடங்கும், இவை பெரும்பாலும் C++ உடன் இணைந்து பயன்படுத்தப்படுகின்றன. நீங்க [threads](https://en.wikipedia.org/wiki/Thread_(computing)), கெர்னல்கள், [shared memory](https://en.wikipedia.org/wiki/Shared_memory) மற்றும் [memory bandwidth](https://en.wikipedia.org/wiki/Memory_bandwidth) ஆகியவற்றைப் பற்றி அறிந்துகொள்ள வேணும். கணக்கீடுகளைச் செய்ய அதிக எண்ணிக்கையிலான அலகுகள் இருப்பது program-ஐ வேகமாக மாற்றும் என்பதற்கு அவசியமில்லை என்பதை நினைவில் கொள்ளுங்கள். அந்தக் கணக்கீடுகளுக்குத் தேவையான data செயலாக்க அலகுகளுக்குப் போதுமான வேகத்தில் வழங்கப்படாவிட்டால், செயல்பாட்டைச் பண்ணுறதுக்குப் பதிலாக data-க்காகக் காத்திருப்பதில் பெரும்பாலான நேரம் செலவிடப்படலாம்.

**Resources / படிக்க வேண்டியவை**

- **[Awesome GPGPU](https://github.com/jslee02/awesome-gpgpu)**
- **[Before GPU Engineering](https://before-gpu-engineering.github.io/BEFORE-GPU-ENGINEERING/toc.html)**
- **[Awesome GPU](https://github.com/Jokeren/Awesome-GPU)**

**Communities / சேர்ந்து கத்துக்குற இடங்கள்**

- **[r/CUDA](https://www.reddit.com/r/CUDA/)**
- **[NVIDIA CUDA Developer Forums](https://forums.developer.nvidia.com/c/accelerated-computing/cuda/206)**
- **[Khronos OpenCL Forum](https://community.khronos.org/c/opencl/14)**
