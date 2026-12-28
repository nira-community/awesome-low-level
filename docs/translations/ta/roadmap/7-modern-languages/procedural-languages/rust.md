#### Rust

<img width="150" alt="rust-logo-512x512" src="https://github.com/user-attachments/assets/86e703e4-ff32-44c2-9e65-4dc8af1093c7" />

C-இல் memory allocate செய்து அதன் pointers-ஐப் பல functions-க்கு அனுப்பினால், கடைசியில் அதை யார் விடுவிப்பது, அந்த pointer இன்னும் செல்லுமா — இதெல்லாம் நாமே கண்காணிக்க வேண்டும். [Rust](https://en.wikipedia.org/wiki/Rust_(programming_language))-இல் ownership மற்றும் borrowing மொழியின் ஒரு பகுதியாகவே உள்ளன; அவற்றுக்கான rules-ஐ compiler சரிபார்த்துவிடும். Safe Rust-இல் garbage collector இல்லாமலேயே [memory safety](https://en.wikipedia.org/wiki/Memory_safety) தருவதற்கும் [data races](https://en.wikipedia.org/wiki/Race_condition#Data_race) தடுப்பதற்கும் இவை உதவுகின்றன.

சில low-level operations-க்கு `unsafe` பயன்படுத்த நேரும். அப்போது compiler-ஆல் சரிபார்க்க முடியாத safety requirements-ஐ அந்த code சரியாகப் பூர்த்தி செய்கிறதா என்று நாமே உறுதிசெய்ய வேண்டும்.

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
