#### 6. GPGPU & Parallel Computing

Graphics processors are designed with the ability to carry out a large number of operations in parallel. This ability is useful even if the operations have nothing to do with creating an image, which is essentially what [GPGPU](https://en.wikipedia.org/wiki/General-purpose_computing_on_graphics_processing_units), or general-purpose computing on the [GPU](https://en.wikipedia.org/wiki/Graphics_processing_unit), is concerned with. Consider an operation on an image where the calculation for a pixel only needs the data for that particular pixel. There is no reason that the operations for all the pixels need to be performed one after the other, so they can be divided up and performed in parallel. Similar problems come up in simulations and machine learning, although not all algorithms can be divided up in this manner.

Some of the tools commonly used here include [CUDA](https://en.wikipedia.org/wiki/CUDA), [OpenCL](https://en.wikipedia.org/wiki/OpenCL), SYCL and HIP, often alongside C++. You'll want to get familiar with [threads](https://en.wikipedia.org/wiki/Thread_(computing)), kernels, [shared memory](https://en.wikipedia.org/wiki/Shared_memory) and [memory bandwidth](https://en.wikipedia.org/wiki/Memory_bandwidth). Bear in mind that having a large number of units available to perform calculations does not necessarily make a program fast. If the data required for those calculations cannot be supplied to the processing units quickly enough, much of the time may be spent waiting for data rather than actually performing the operation.

**Resources**

- **[Awesome GPGPU](https://github.com/jslee02/awesome-gpgpu)**
- **[Before GPU Engineering](https://before-gpu-engineering.github.io/BEFORE-GPU-ENGINEERING/toc.html)**
- **[Awesome GPU](https://github.com/Jokeren/Awesome-GPU)**

**Communities**

- **[r/CUDA](https://www.reddit.com/r/CUDA/)**
- **[NVIDIA CUDA Developer Forums](https://forums.developer.nvidia.com/c/accelerated-computing/cuda/206)**
- **[Khronos OpenCL Forum](https://community.khronos.org/c/opencl/14)**
