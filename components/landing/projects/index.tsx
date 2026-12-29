"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { useOnScreen } from "../../../hooks";
import {
  Project as ProjectWrapper,
  ProjectActions,
  ProjectImg,
  ProjectTitle,
  Section,
  Text,
  Wrapper,
} from "./styles";

import Title from "../../common/title";
interface projectI {
  title: string;
  image: string;
  repo: string;
  text: string;
  placeholder: string;
  link: string;
  techs: string[];
}
interface propsI {
  projects: projectI[];
  title?: string;
  id?: string;
}

const Projects = ({
  projects,
  title = "Full Stack Projects",
  id = "projects",
}: propsI) => {
  const [isVisible, ref] = useOnScreen({
    rootMargin: "0px 0px 0px 0px",
    threshold: 0.2,
  });
  return (
    <Section
      id={id}
      className="px-[2rem]  md:px-[1rem] pt-[4.5rem]"
      ref={ref}
      tabIndex={0}
    >
      <div className="mx-auto w-full max-w-6xl">
        <Title isVisible={isVisible}>{title}</Title>
        <Wrapper $isVisible={isVisible} className="lg:block md:gap-4">
          {projects.map((projectData, idx) => (
            <ProjectWrapper tabIndex={0} key={idx}>
              <ProjectTitle className="text-color-primary dark:text-color-white">
                {projectData.title}
              </ProjectTitle>
              <ProjectImg $placeholderColor={projectData.placeholder}>
                <Image
                  fill
                  sizes="(max-width: 1024px) 100vw, 300px"
                  src={projectData.image}
                  alt={`${projectData.title} image`}
                  style={{ objectFit: "cover", objectPosition: "center" }}
                />
              </ProjectImg>
              <Text className="text-color-primary dark:text-color-white">
                {projectData.text}
              </Text>
              <ProjectActions>
                {projectData.repo ? (
                  <button className="text-color-white bg-color-secondary capitalize py-[.2rem] px-[.5rem] text-center font-bold mx-[1rem] border-[1px] transition-all delay-[1000] ease-in hover:bg-color-white hover:text-color-secondary hover:border-color-secondary focus:bg-color-white focus:text-color-secondary focus:border-color-secondary">
                    <Link href={projectData.repo} target="_blank">
                      code
                    </Link>
                  </button>
                ) : null}
                {projectData.link ? (
                  <button className="text-color-white bg-color-secondary capitalize py-[.2rem] px-[.5rem] text-center font-bold border-[1px] transition-all delay-[1000] ease-in hover:bg-color-white hover:text-color-secondary hover:border-color-secondary focus:bg-color-white focus:text-color-secondary focus:border-color-secondary">
                    <Link href={projectData.link} target="_blank">
                      demo
                    </Link>
                  </button>
                ) : null}
              </ProjectActions>
            </ProjectWrapper>
          ))}
        </Wrapper>
      </div>
    </Section>
  );
};
export default Projects;
