#### 6. GPGPU & Parallel Computing

A [GPU](https://en.wikipedia.org/wiki/Graphics_processing_unit) can carry out many operations in parallel. Suppose you apply a filter where the result for each pixel depends only on that pixel's original value. The GPU can handle many of those calculations at the same time. [GPGPU](https://en.wikipedia.org/wiki/General-purpose_computing_on_graphics_processing_units), or general-purpose computing on a GPU, uses that capability for work such as simulations and machine learning. How well it works depends on how the problem can be divided.

You'll see tools such as [CUDA](https://en.wikipedia.org/wiki/CUDA), [OpenCL](https://en.wikipedia.org/wiki/OpenCL), SYCL, and HIP, often alongside C++. Learn how kernels and [threads](https://en.wikipedia.org/wiki/Thread_(computing)) divide up the work, where [shared memory](https://en.wikipedia.org/wiki/Shared_memory) is useful, and what [**memory bandwidth**](https://en.wikipedia.org/wiki/Memory_bandwidth) means for the program. A GPU with many units available to do the calculation can still spend much of its time waiting for the data it needs.

**Resources**

- **[Awesome GPGPU](https://github.com/jslee02/awesome-gpgpu)**
- **[Before GPU Engineering](https://before-gpu-engineering.github.io/BEFORE-GPU-ENGINEERING/toc.html)**
- **[Awesome GPU](https://github.com/Jokeren/Awesome-GPU)**

**Communities**

- **[r/CUDA](https://www.reddit.com/r/CUDA/)**
- **[NVIDIA CUDA Developer Forums](https://forums.developer.nvidia.com/c/accelerated-computing/cuda/206)**
- **[Khronos OpenCL Forum](https://community.khronos.org/c/opencl/14)**
