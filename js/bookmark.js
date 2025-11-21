const bookmark_couseres = [
    {   
        logo: "svg_Numpy",
        tital: "NumPy - Binomial Distribution",
        sub_tital: "NumPy Tutorial",
        completed: "Completed",
        day: "Jun 14, 2025"
    },
    {   
        logo: "svg_Numpy",
        tital: "NumPy - Seaborn Module",
        sub_tital: "NumPy Tutorial",
        completed: "Completed",
        day: "Jun 14, 2025"
    },
    {   
        logo: "svg_Numpy",
        tital: "NumPy - Normal Distribution",
        sub_tital: "NumPy Tutorial",
        completed: "Completed",
        day: "Jun 14, 2025"
    },
    {   
        logo: "svg_python",
        tital: "Python - Mean Median Mode",
        sub_tital: "Python Tutorial",
        completed: "Completed",
        day: "Jun 14, 2025"
    },
    {   
        logo: "svg_python",
        tital: "Python - Matplotlib Grid",
        sub_tital: "Python Tutorial",
        completed: "Completed",
        day: "Jun 14, 2025"
    },
    {   
        logo: "svg_python",
        tital: "Python - PIP",
        sub_tital: "Python Tutorial",
        completed: "Completed",
        day: "Jun 14, 2025"
    },
    {   
        logo: "svg_java",
        tital: "Java - OOP",
        sub_tital: "Java Tutorial",
        completed: "Completed",
        day: "Jun 14, 2025"
    },
    {   
        logo: "svg_java",
        tital: "Java - Classes/Objects",
        sub_tital: "Java Tutorial",
        completed: "Completed",
        day: "Jun 14, 2025"
    },
    {   
        logo: "svg_java",
        tital: "Java - Class Methods",
        sub_tital: "Java Tutorial",
        completed: "Completed",
        day: "Jun 14, 2025"
    }
]

const bookmark_item = document.querySelector(".container_bookmark")
bookmark_couseres.forEach(el=> {
    bookmark_item.innerHTML += `
        <div class="grid__column-4 reveal">
            <div class="item_bookmark card__courser-item">
                <div class="logo">
                    <div class="${el.logo} logo__size-32"></div>
                </div>
                <p class="bookmark_sub-tital .card__courser-info">Lesson</p>
                <h3 class="bookmark_tital card__courser-name">${el.tital}</h3>
                <p class="bookmark_sub-tital .card__courser-info">${el.sub_tital}</p>
                <div class="bookmark_status">
                    <div class="complete_status">
                        <i class="fa-solid fa-circle-check"></i>
                        ${el.completed}
                    </div>
                    <div class="bookmark_day">
                        <i class="fa-regular fa-calendar"></i>
                        ${el.day}
                    </div>
                </div>
                <div class="bookmark_logo">
                    <i class="fa-solid fa-bookmark"></i>
                </div>
            </div>
        </div>
    `
})