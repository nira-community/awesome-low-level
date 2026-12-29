#### Rust

<img width="150" alt="rust-logo-512x512" src="https://github.com/user-attachments/assets/86e703e4-ff32-44c2-9e65-4dc8af1093c7" />

When you pass a pointer around in C, you have to keep track of who will free the allocation and whether anything still needs it. [Rust](https://en.wikipedia.org/wiki/Rust_(programming_language)) expresses those relationships through **ownership and borrowing**. The compiler checks the rules, allowing safe Rust to provide [memory safety](https://en.wikipedia.org/wiki/Memory_safety) and prevent [data races](https://en.wikipedia.org/wiki/Race_condition#Data_race) without using a garbage collector.

Some low-level operations require `unsafe`. When you write code that uses those operations, you're responsible for meeting their safety requirements so the rest of the program can rely on them.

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
