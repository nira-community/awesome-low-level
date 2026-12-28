#### 6. GPGPU & Parallel Computing

Suppose you want to adjust the brightness of an image. If each output pixel depends only on the corresponding input pixel, you can process many pixels at once. Graphics processors are designed for this kind of parallel work. [GPGPU](https://en.wikipedia.org/wiki/General-purpose_computing_on_graphics_processing_units), or general-purpose computing on the [GPU](https://en.wikipedia.org/wiki/Graphics_processing_unit), applies the same idea to problems outside graphics, including simulations and machine learning. The first question is which parts of the calculation can proceed independently.

Common tools include [CUDA](https://en.wikipedia.org/wiki/CUDA), [OpenCL](https://en.wikipedia.org/wiki/OpenCL), SYCL and HIP, often used alongside C++. As you learn to write kernels and divide the work among [threads](https://en.wikipedia.org/wiki/Thread_(computing)), pay attention to where each thread gets its data. Can several threads reuse a value in [shared memory](https://en.wikipedia.org/wiki/Shared_memory)? If the processor spends most of its time waiting for data, [memory bandwidth](https://en.wikipedia.org/wiki/Memory_bandwidth) may limit performance even when there are plenty of processing units available.

**Resources**

- **[Awesome GPGPU](https://github.com/jslee02/awesome-gpgpu)**
- **[Before GPU Engineering](https://before-gpu-engineering.github.io/BEFORE-GPU-ENGINEERING/toc.html)**
- **[Awesome GPU](https://github.com/Jokeren/Awesome-GPU)**

**Communities**

- **[r/CUDA](https://www.reddit.com/r/CUDA/)**
- **[NVIDIA CUDA Developer Forums](https://forums.developer.nvidia.com/c/accelerated-computing/cuda/206)**
- **[Khronos OpenCL Forum](https://community.khronos.org/c/opencl/14)**
