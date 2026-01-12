import React from 'react'
import { projects } from '../data'
import SectionTitle from './SectionTitle'
import ProjectsCard from './ProjectsCard'



const Projects = () => {
  return (
    <section className='' id="projects">
        <SectionTitle text="web creations
"/>
    <div className="grid py-16  lg:grid-cols-2 xl:grid-cols-3 md:grid-cols-2 sm:grid-cols-1 gap-8">
        {
            projects.map((project)=>{
                return <ProjectsCard  key={project.id} {...project}/>
            })
        }
    </div>
    </section>
  )
}

export default Projects