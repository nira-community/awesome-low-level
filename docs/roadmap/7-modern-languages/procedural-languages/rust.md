#### Rust

<img width="150" alt="rust-logo-512x512" src="https://github.com/user-attachments/assets/86e703e4-ff32-44c2-9e65-4dc8af1093c7" />

When you pass pointers around a C program, you have to keep track of who will free the memory and whether anyone still needs it. In [Rust](https://en.wikipedia.org/wiki/Rust_(programming_language)), you express those relationships through ownership and borrowing. The compiler checks the rules as you build the program. In safe Rust, those checks help guarantee [memory safety](https://en.wikipedia.org/wiki/Memory_safety) and prevent [data races](https://en.wikipedia.org/wiki/Race_condition#Data_race) without a garbage collector.

Some low-level operations, such as dereferencing a raw pointer, require `unsafe`. When you use one, you're responsible for checking the safety conditions the compiler can't verify.

**Resources**

- **[The Rust Programming Language](https://doc.rust-lang.org/book/)**
- **[Rustlings](https://github.com/rust-lang/rustlings)**
- **[Exercism Rust Track](https://exercism.org/tracks/rust)**
- **[Learning Rust](https://learning-rust.github.io/)**
- **[This Week in Rust](https://this-week-in-rust.org/)**
- **[Rust by Example](https://doc.rust-lang.org/rust-by-example/)**
- **[Beginner's Series to Rust](https://learn.microsoft.com/en-us/shows/beginners-series-to-rust/)**
- **[The Little Book of Rust Macros](https://veykril.github.io/tlborm/)**
- **[Learn Rust Page](https://www.rust-lang.org/learn)**
- **[Rust FFI Omnibus](https://jakegoulding.com/rust-ffi-omnibus/)**
- **[Rust Cheatsheet](https://cheats.rs/)**
- **[Awesome Rust](https://github.com/rust-unofficial/awesome-rust)**
