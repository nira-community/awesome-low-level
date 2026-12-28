### General-Purpose Systems Languages

When looking at other systems languages, pay attention to how they deal with some of the things you had to do yourself in C. With C++, for instance, you can manage resources manually or use RAII to associate resource lifetimes with objects. Rust has ownership and borrowing rules which the compiler checks, while Go uses a garbage-collected runtime. Which of these is useful to you depends a lot on the software you're working on and how much control you need over its resources.
