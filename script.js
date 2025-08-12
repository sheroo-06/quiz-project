
  const cppQuestions = [
    {
      q: "What is the correct syntax to output 'Hello World' in C++?",
      options: ["System.out.println()", "Console.WriteLine()", "print()", "cout<<\"Hello world\";"],
      answer: 3,
      img: src = "stars.png"
    },
    {
      q: "Which of the following is called address operator?",
      options: ["*", "&", "_", "%"],
      answer: 1,
      img: src = "home.png"
    },
    {
      q: "Which of the following is used for comments in C++?",
      options: ["// comment", "/* comment */", "both", "// comment */"],
      answer: 2,
      img: src = "comment.png"
    },
    {
      q: "Who created C++?",
      options: ["Bjarne Stroustrup", "Dennis Ritchie", "Ken Thompson", "Brian Kernighan"],
      answer: 0,
      img: src = "person.png"
    },
    {
      q: "A loop within a loop is called:",
      options: ["complex loop", "nested loop", "infinite loop", "dual loop"],
      answer: 1,
      img: src = "loops.png"
    }
  ];

  const ictQuestions = [
    {
      q: "You can connect an electronic instrument to your computer via the ______ port.",
      options: ["p2p", "USB", "HDX", "MIDI"],
      answer: 1,
      img: src = "ports.png"
    },
    {
      q: "Word processor can:",
      options: ["Copy text", "Insert text", "Find and replace text", "All"],
      answer: 3,
      img: src = "wordprocessor.png"
    },
    {
      q: "What is the extension for a Web page document?",
      options: ["html", "exe", "ppt", "xls"],
      answer: 0,
      img: src = "html.png"
    },
    {
      q: "______ is copyrighted software that is free for a limited time period.",
      options: ["Groupware", "Freeware", "Shareware", "Malware"],
      answer: 2,
      img: src = "copyright.png"
    },
    {
      q: "Which of the following is not inside the system unit?",
      options: ["RAM", "Monitor", "Hard disk", "Adapter Cards"],
      answer: 1,
      img: src = "sysunit.png"
    }
  ];

  let questions = [], current = 0, score = 0, username = "";

  function startQuiz(subject) {
    username = document.getElementById("username").value;
    if (!username) {
      alert("Please enter your name!");
      return;
    }

    questions = subject === 'cpp' ? cppQuestions : ictQuestions;
    document.getElementById("subject-title").innerText = subject.toUpperCase() + " Quiz";
    document.getElementById("start-box").style.display = "none";
    document.getElementById("quiz-box").style.display = "block";
    showQuestion();
  }

  function showQuestion() {
    if (current >= questions.length) return showResult();

    const q = questions[current];
    document.getElementById("question-text").innerText = `${current + 1}) ${q.q}`;
    document.getElementById("question-img").src = q.img;
    const optionsBox = document.getElementById("options");
    optionsBox.innerHTML = "";

    q.options.forEach((opt, index) => {
      const btn = document.createElement("button");
      btn.innerText = opt;
      btn.onclick = () => {
        if (index === q.answer) score++;
        current++;
        showQuestion();
      };
      optionsBox.appendChild(btn);
    });
  }

  function showResult() {
    document.getElementById("quiz-box").style.display = "none";
    document.getElementById("result-box").style.display = "block";
    const percent = (score / 5) * 100;

    document.getElementById("user-name").innerText = `Student Name: ${username}`;
    document.getElementById("score").innerText = `Marks: ${score} out of 5`;
    document.getElementById("percentage").innerText = `Percentage: ${percent}%`;
    document.getElementById("status").innerText = percent >= 50 ? "Status: Pass" : "Status: Fail";
  }

