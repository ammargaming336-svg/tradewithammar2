const courses = [
    { name: 'Beginner Forex', duration: '4 weeks' },
    { name: 'Advanced Forex', duration: '6 weeks' },
    { name: 'Expert Strategies', duration: '8 weeks' }
];

const courseList = document.getElementById('course-list');
courses.forEach(course => {
    const div = document.createElement('div');
    div.innerHTML = `<h3>${course.name}</h3><p>Duration: ${course.duration}</p>`;
    courseList.appendChild(div);
});
