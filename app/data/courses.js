export const courses = [
  {
    id: 'course1',
    name: 'Core Java',
    description:
      'Java is a high-level, object-oriented programming language used to build web apps, mobile applications, and enterprise software systems.',
    lessons: [
      {
        id: 'lesson1',
        title: 'Variables and Data types',
        content:
          'Java is a high-level, object-oriented programming language developed by Sun Microsystems in 1995. It is mostly used for building desktop applications, web applications, Android apps and enterprise systems.',
        quiz: [
          {
            qid: 'q1',
            first: 'What is the default value of a boolean variable in Java?',
            opt: ['true', 'false', '0', 'null'],
            ans: 'false',
          },
          {
            qid: 'q2',
            first:
              'Which data type is best for storing the ASCII value of a character?',
            opt: ['char', 'byte', 'int', 'short'],
            ans: 'char',
          },
        ],
      },
      {
        id: 'lesson2',
        title: 'Java Collections Tutorial',
        content:
          'Java Collection Framework (JCF) is a set of classes and interfaces that provide ready-made data structures to store and manipulate groups of objects efficientlyJava provides built-in collection classes like List, Set, Map and Queue, so developers don’t need to write their own data management algorithms.The Collection Framework improves productivity by making code more reusable, maintainable and faster to develop.',
        quiz: [
          {
            qid: 'q1',
            first: 'Which of these packages contain all the collection classes?',
            opt: ['java.lang', 'java.util', 'java.net', 'java.awt'],
            ans: 'java.util',
          },
          {
            qid: 'q2',
            first: 'Which of this interface is not a part of Java’s collection framework?',
            opt: ['List', 'Set', 'SortedMap', 'SortedList'],
            ans: 'SortedList',
          },
        ],
      },
    ],
  },

  {
    id: 'course2',
    name: 'Advance Java',
    description:
      'Advanced Java refers to Java concepts beyond the basics of Core Java. It includes JDBC, Servlets, JSP, Java EE, web services and frameworks like Spring and Hibernate.Advanced Java is used to build robust, scalable and dynamic applications for enterprise projects, web development and backend systems.It enables developers to create complex applications that integrate smoothly with databases, web servers and modern technologies.It also provide opportunities in backend development, enterprise software and cloud-based applications.',
    lessons: [
      {
        id: 'lesson3',
        title: 'JDBC (Java Database Connectivity)',
        content:
          'JDBC is an API that helps applications to communicate with databases. It allows Java programs to connect to a database, run queries, retrieve and manipulate data. Because of JDBC, Java applications can easily work with different relational databases like MySQL, Oracle, PostgreSQL and more.',
        quiz: [
          {
            qid: 'q1',
            first: 'What is the main purpose of JDBC in Java?',
            opt: ['Manage user authentication', 'Connect and interact with databases', 'Enhance file operations', 'Optimize memory usage'],
            ans: 'Connect and interact with databases',
          },
          {
            qid: 'q2',
            first:
              'Which interface represents a SQL database connection in JDBC?',
            opt: ['ResultSet', 'Statement', 'Connection', 'DriverManager'],
            ans: 'Connection',
          },
        ],
      },
      {
        id: 'lesson4',
        title: 'File Handling in Java',
        content:
          'In Java, file handling means working with files like creating them, reading data, writing data or deleting them. It helps a program save and use information permanently on the computer.',
        quiz: [
          {
            qid: 'q1',
            first: 'Which package contains the File class in Java?',
            opt: ['java.io.file', 'java.file', 'java.io', 'java.nio.file'],
            ans: 'java.io',
          },
          {
            qid: 'q2',
            first: 'What is the purpose of the createNewFile() method in the File class?',
            opt: ['To open an existing file', 'To create a new directory', 'To delete a file', 'To create a new file if it does not exist'],
            ans: 'To create a new file if it does not exist',
          },
        ],
      },
    ],
  },
];
