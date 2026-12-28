#### Rust

<img width="150" alt="rust-logo-512x512" src="https://github.com/user-attachments/assets/86e703e4-ff32-44c2-9e65-4dc8af1093c7" />

C-இல் memory allocate செய்து pointers-ஐ பல பகுதிகளுக்கு அனுப்பினால் யார் அதை free செய்ய வேண்டும், இன்னும் யாருக்காவது memory-ஐ access செய்ய வேண்டியிருக்கிறதா என்பதை நீங்களே track செய்ய வேண்டும். [Rust](https://en.wikipedia.org/wiki/Rust_(programming_language))-இல் ownership, borrowing language கருத்துகளாகவே இருக்கிறது. Compiler rules check செய்வதால் safe Rust garbage collector இல்லாமல் [memory safety](https://en.wikipedia.org/wiki/Memory_safety) கொடுக்கவும் [data races](https://en.wikipedia.org/wiki/Race_condition#Data_race)-ஐத் தடுக்கவும் முடியும்.

சில low-level operations-க்கு `unsafe` பயன்படுத்த வேண்டியிருக்கும். அப்போது அந்த operations safety requirements-ஐ பூர்த்தி செய்கிறதா என்று உறுதி செய்வது உங்கள் பொறுப்பு.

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
