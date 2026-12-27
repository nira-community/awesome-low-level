#### 6. GPGPU & Parallel Computing

A graphics processor is built to perform many operations in parallel, a property that is useful even when you're not drawing anything. [GPGPU](https://en.wikipedia.org/wiki/General-purpose_computing_on_graphics_processing_units) is the use of the [GPU](https://en.wikipedia.org/wiki/Graphics_processing_unit) for general-purpose computation. Image processing provides a good example: an operation that transforms each pixel independently can be divided into many smaller tasks. Similar opportunities arise in simulations and machine learning, though not every algorithm is easy to parallelize.

Common tools include [CUDA](https://en.wikipedia.org/wiki/CUDA), [OpenCL](https://en.wikipedia.org/wiki/OpenCL), SYCL, or HIP, usually with C++. The topics you'll encounter include [threads](https://en.wikipedia.org/wiki/Thread_(computing)), kernels, [shared memory](https://en.wikipedia.org/wiki/Shared_memory), and [memory bandwidth](https://en.wikipedia.org/wiki/Memory_bandwidth). As you learn about these topics, pay attention to how data moves between memory and the processing units, because the cost of moving data can limit the performance of a parallel computation.

**Resources**

- **[Awesome GPGPU](https://github.com/jslee02/awesome-gpgpu)**
- **[Before GPU Engineering](https://before-gpu-engineering.github.io/BEFORE-GPU-ENGINEERING/toc.html)**
- **[Awesome GPU](https://github.com/Jokeren/Awesome-GPU)**

**Communities**

- **[r/CUDA](https://www.reddit.com/r/CUDA/)**
- **[NVIDIA CUDA Developer Forums](https://forums.developer.nvidia.com/c/accelerated-computing/cuda/206)**
- **[Khronos OpenCL Forum](https://community.khronos.org/c/opencl/14)**
