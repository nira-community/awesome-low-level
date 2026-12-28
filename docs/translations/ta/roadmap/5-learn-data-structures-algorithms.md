## 5. Data Structures & Algorithms கத்துக்கோங்க

C-இல் programs எழுதுவதில் உங்களுக்குச் சிறிது அனுபவம் கிடைத்தவுடன், [data structures](https://en.wikipedia.org/wiki/Data_structure) மற்றும் [algorithms](https://en.wikipedia.org/wiki/Algorithm) (DSA) பற்றிப் படிக்கத் ஆரம்பிங்க. ஒரு program-ல் பயன்படுத்தப்படும் data-ஐப் பிரதிநிதித்துவப்படுத்த பல வழிகளும், அந்த data-ல் ஒரு குறிப்பிட்ட செயல்பாட்டைச் செய்ய பல வழிகளும் உள்ளன. உங்கள் program வேலை பண்ண வேண்டிய data-களின் அளவு அதிகரிக்கும்போது, நீங்க இங்கே செய்யும் தேர்வுகள் மிகவும் முக்கியமானதாகிவிடும்.

[arrays](https://en.wikipedia.org/wiki/Array_(data_structure)) மற்றும் [linked lists](https://en.wikipedia.org/wiki/Linked_list) உடன் ஆரம்பிங்க. ஒரு array மற்றும் ஒரு இணைப்புப் பட்டியலில் ஒரே எண்ணிக்கையிலான கூறுகள் இருப்பதாகவும், அவற்றை அனைத்தையும் நாம வரிசையாகச் சுற்றிவர விரும்புகிறோம் என்றும் வைத்துக்கொள்வோம். array-இன் கூறுகள் memory-இல் தொடர்ச்சியாக அமைந்துள்ளன, எனவே CPU சில data-ஐ cache-க்குப் பெறும்போது, அடுத்தடுத்த மறுநிகழ்வுகளுக்கும் data-ஐப் பெறுவதற்கான வாய்ப்புகள் அதிகம். இணைப்புப் பட்டியலில், ஒவ்வொரு முனையிலிருந்தும் அடுத்த முனைக்கு ஒரு pointer-ஐப் பின்தொடர வேண்டும், மேலும் அந்த முனைகள் memory-இல் அருகருகே அமைந்திருப்பதற்கு எந்த உத்தரவாதமும் இல்லை. இரண்டு நிலைகளிலும் ஒரே எண்ணிக்கையிலான கூறுகளைக் கடந்தாலும், அந்தக் கூறுகளை அணுகுவதற்குச் செலவிடப்படும் உண்மையான நேரம் கணிசமாக வேறுபடலாம்.

அவற்றுடன், [searching](https://en.wikipedia.org/wiki/Search_algorithm) மற்றும் [sorting](https://en.wikipedia.org/wiki/Sorting_algorithm) ஆகியவற்றின் எளிய வடிவங்களான [linear search](https://en.wikipedia.org/wiki/Linear_search), [binary search](https://en.wikipedia.org/wiki/Binary_search_algorithm), மற்றும் [bubble sort](https://en.wikipedia.org/wiki/Bubble_sort) ஆகியவற்றைக் கத்துக்கோங்க. [recursion](https://en.wikipedia.org/wiki/Recursion_(computer_science))-உடனும் பழகிக்கொள்ளுங்கள், ஏனெனில் பிற்காலத் தலைப்புகள் பல அதன் அடிப்படையிலேயே கட்டமைக்கப்பட்டுள்ளன.

இந்த அடிப்படை data structures மற்றும் algorithms-ஐப் பயிற்சி செய்த பிறகு, [stacks](https://en.wikipedia.org/wiki/Stack_(abstract_data_type)), [queues](https://en.wikipedia.org/wiki/Queue_(abstract_data_type)), மற்றும் [hash tables](https://en.wikipedia.org/wiki/Hash_table)-க்குச் செல்லவும். அதன்பிறகு, [trees](https://en.wikipedia.org/wiki/Binary_tree) மற்றும் [traversal techniques](https://en.wikipedia.org/wiki/Tree_traversal)-ஐக் கற்றுக்கொண்டு, பின்னர் [heaps](https://en.wikipedia.org/wiki/Heap_(data_structure)) மற்றும் [graphs](https://en.wikipedia.org/wiki/Graph_(abstract_data_type))-ஐக் கத்துக்கோங்க. மிகவும் சிக்கலான தலைப்புகளைப் பின்னர் கத்துக்கோங்க.

இந்த தலைப்புகளைப் பற்றிப் படிக்கும்போது, அடுத்ததற்குச் செல்வதற்கு முன் சில சிறிய கணக்குகளைத் தீர்க்கவும். உங்கள் தீர்வு ஏன் சரியானது என்பதைப் புரிந்துகொள்வதில் கவனம் செலுத்துங்கள், அதை மனப்பாடம் செய்வதை விட. பயிற்சியின் மூலம் உங்கள் problem தீர்க்கும் திறனை மேம்படுத்திக் கொள்வீர்கள்.

algorithms-ஐப் படிக்கும்போது, உள்ளீட்டின் அளவை அதிகரிக்கும்போது என்ன நடக்கிறது என்பதைக் கருத்தில் கொள்வது பயனுள்ளதாக இருக்கும். நீங்க ஒரு மதிப்புகளின் பட்டியலில் நேரியல் தேடலைப் பயன்படுத்தித் தேடும்போது, பட்டியலில் உள்ள ஒவ்வொரு உறுப்பையும் சரிபார்க்கும் நிலைக்கு நீங்க வரக்கூடும். binary தேடலில், data வரிசைப்படுத்தப்பட்டதாகக் கொண்டால், மீதமுள்ள வரம்பில் பாதியை நீங்க மீண்டும் மீண்டும் நீக்குகிறீர்கள். ஒரு குறிப்பிட்ட computerயில் program இயங்குவதற்கு எடுக்கும் உண்மையான நேரத்தை குறிப்பிடாமலேயே, உள்ளீட்டின் அளவு அதிகரிக்கும்போது தேவைப்படும் நேரத்தின் அளவு அல்லது இடம் எப்படி அதிகரிக்கிறது என்பதை விவரிக்க [Big O notation](https://en.wikipedia.org/wiki/Big_O_notation) நமக்கு உதவுகிறது.

ஒரு குறிப்பிட்ட computerயில் எந்தச் செயலாக்கம் வேகமாக இருக்கும் என்பதை இது அவசியமாக நமக்குச் சொல்லாது. இரண்டு algorithms-களுக்கு ஒரே மாதிரியான நேரச் சிக்கலத்தன்மை இருக்கலாம், அதாவது, அவற்றின் இயங்கும் நேரங்கள் ஒரே மாதிரியான எல்லையற்ற விகிதத்தில் வளர்கின்றன, ஆனால் அதன் data எப்படி அமைக்கப்பட்டுள்ளது மற்றும் அணுகப்படுகிறது என்பதால், ஒன்று CPU cache-ஐ மிகவும் சிறப்பாகப் பயன்படுத்தலாம். மேலே உள்ள array மற்றும் இணைப்புப் பட்டியல் உதாரணத்தைப் போலவே, data-ஐ அணுகுவதற்கான செலவும் ஒரு பொருட்டாக இருக்கலாம். ஒரு செயலாக்கத்தின் performance முக்கியமானதாக இருந்தால், அதே உள்ளீட்டுடன் இரண்டு அணுகுமுறைகளையும் அளவிட முயற்சி பண்ணுங்க.

> DSA எந்த மொழியையும் சார்ந்திருக்கவில்லை, எனவே நீங்க விரும்பும் எந்த மொழியிலும் அதன் முக்கியக் கருத்துக்களைக் கத்துக்கலாம். இருப்பினும், இந்த வழிகாட்டி low-level programming பற்றியது என்பதால், C-இல் அதைக் கற்பிக்கும் resources பொதுவா அதிக உதவிகரமானதாக இருக்கும்.

**Resources / படிக்க வேண்டியவை**

- **[MIT 6.006: Introduction to Algorithms](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/)**
- **[CS3 Data Structures & Algorithms](https://opendsa-server.cs.vt.edu/ODSA/Books/CS3/html/index.html)**
- **[Analysis of Algorithms Lectures](https://www3.cs.stonybrook.edu/~skiena/373/videos/)**
- **[Notes on Data Structures and Programming Techniques](https://cs.yale.edu/homes/aspnes/classes/223/notes.html)**
- **[Algorithms for Competitive Programming](https://cp-algorithms.com/)**
- **[Algorithms Design in C](https://www.ime.usp.br/~pf/algorithms/)**
- **[C DSA interactive Suite](https://github.com/darshan2456/C_DSA_interactive_suite)**
- **[Algorithms (Sedgewick & Wayne)](https://algs4.cs.princeton.edu/home/)**
- **[Algorithm Books](https://github.com/0bprashanthc/algorithm-books/tree/master)**
