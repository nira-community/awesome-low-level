#### 6. GPGPU & Parallel Computing

GPUs are designed to perform a large number of operations in parallel, and this is useful for more than just rendering graphics. [GPGPU](https://en.wikipedia.org/wiki/General-purpose_computing_on_graphics_processing_units) refers to using the [GPU](https://en.wikipedia.org/wiki/Graphics_processing_unit) for general-purpose calculations. If you're applying a transformation to an image and each pixel can be processed independently, for example, the work can be split into many smaller tasks. There are plenty of similar problems in simulations and machine learning, although some algorithms don't lend themselves particularly well to parallel execution.

You'll often see [CUDA](https://en.wikipedia.org/wiki/CUDA), [OpenCL](https://en.wikipedia.org/wiki/OpenCL), SYCL and HIP used for this work, generally with C++. Some of the concepts to get familiar with are [threads](https://en.wikipedia.org/wiki/Thread_(computing)), kernels, [shared memory](https://en.wikipedia.org/wiki/Shared_memory) and [memory bandwidth](https://en.wikipedia.org/wiki/Memory_bandwidth). How you move data between memory and the processing units matters quite a bit, since the time spent moving it can limit the performance of the computation itself.

**Resources**

- **[Awesome GPGPU](https://github.com/jslee02/awesome-gpgpu)**
- **[Before GPU Engineering](https://before-gpu-engineering.github.io/BEFORE-GPU-ENGINEERING/toc.html)**
- **[Awesome GPU](https://github.com/Jokeren/Awesome-GPU)**

**Communities**

- **[r/CUDA](https://www.reddit.com/r/CUDA/)**
- **[NVIDIA CUDA Developer Forums](https://forums.developer.nvidia.com/c/accelerated-computing/cuda/206)**
- **[Khronos OpenCL Forum](https://community.khronos.org/c/opencl/14)**
