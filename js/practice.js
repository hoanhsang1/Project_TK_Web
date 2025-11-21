const Allpractice = [
        {
            logo:"svg_html",
            job:"Web Development",
            name:"HTML",
            progress:"0 / 13 Completed"
        },
        {
            logo:"svg_css",
            job:"Web Development",
            name:"CSS",
            progress:"0 / 27 Completed"
        },
        {
            logo:"svg_sql",
            job:"Data Analytics, Data Analytics",
            name:"SQL",
            progress:"0 / 7 Completed"
        },
        {
            logo:"svg_js",
            job:"Programming, Web Development",
            name:"Javascript",
            progress:"0 / 29 Completed"
        },
        {
            logo:"svg_java",
            job:"Programming, Data Analytics, Data Analytics",
            name:"Java",
            progress:"0 / 12 Completed"
        },
        {
            logo:"svg_python",
            job:"Programming, Data Analytics",
            name:"Python",
            progress:"0 / 161 Completed"
        },
        {
            logo:"svg_c-plusplus",
            job:"Programming, Data Analytics",
            name:"C++",
            progress:"0 / 153 Completed"
        },
        {
            logo:"svg_Django",
            job:"Web Development, Data Analytics",
            name:"Django",
            progress:"0 / 23 Completed"
        },
        {
            logo:"svg_Numpy",
            job:"Data Analytics",
            name:"Numpy",
            progress:"0 / 33 Completed"
        },
        {
            logo:"svg_React",
            job:"Web Development",
            name:"React",
            progress:"0 / 14 Completed"
        },
    ]
    const practice = document.querySelector(".container_practice")
    Allpractice.forEach(el=>{
        practice.innerHTML += `
            <div class="grid__column-4">
                <div class="item_practice card__courser-item reveal">
                    <div class="logo">
                        <div class="${el.logo} logo__size-32"></div>
                    </div>
                    <p class="practice_sub-tital .card__courser-info">${el.job}</p>
                    <h3 class="m-0 mt-12 practice_tital card__courser-name">${el.name} Practice Test</h3>
                    <p class="m-0 mt-12 practice_sub-tital .card__courser-info">Time: 45-60min  •  Questions: About 60</p>
                    <div class="btn">Take test</div>
                </div>
            </div>
        `
    })

    const take_text = document.querySelectorAll(".btn")
    const modal = document.querySelector(".modal")
    take_text.forEach(el=>{
        el.addEventListener("click",el=> {
            modal.classList.add("show")
        })
    })

    const close = document.querySelector(".close")

    close.addEventListener("click",el=> {
        modal.classList.remove("show")
    })

    const start_test = document.getElementById("test")
    