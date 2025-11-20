import React from "react";
import Section from "../components/Section";

const teamData = [
  {
    designation: "Directors",
    members: [
      {
        name: "Varun Jiyani",
        title: "Director",
        img: "/src/assets/teams/Varun.jpeg",
      },
      {
        name: "Siddesh Kadam",
        title: "Director",
        img: "src/assets/teams/Siddesh.png",
      },
      {
        name: "Bhagya Nagda",
        title: "Director",
        img: "src/assets/teams/Bhagya.jpeg",
      },
      {
        name: "Asmi Jain",
        title: "Director",
        img: "src/assets/teams/ASMI SANJAY JAIN.jpeg",
      },
    ],
  },
  {
    designation: "Co-Director",
    members: [
      {
        name: "Kaushal Patel",
        title: "Co-Director",
        img: "src/assets/teams/Kaushal.jpeg",
      },
     
    ],
  },
  {
    designation: "Secretaries",
    members: [
      {
        name: "Tanish Nandu",
        title: "Secretary",
        img: "src/assets/teams/tanish nandu.jpeg",
      },
      {
        name: "Ashish Bangari",
        title: "Secretary",
        img: "src/assets/teams/ashish.jpg",
      },
      {
        name: "Anshita Jain",
        title: "Secretary",
        img: "src/assets/teams/Anshita.jpeg",
      },
    ],
  },
  {
    designation: "Core Team",
    members: [
      {
        name: "Sumeet Nikum",
        title: "Core Team",
        img: "src/assets/teams/Sumeet.jpeg",
      },
      {
        name: "Aryan Mishra",
        title: "Core Team",
        img: "src/assets/teams/Aryan Mishra.jpeg",
      },
      {
        name: "Vivek Samanta",
        title: "Core Team",
        img: "/src/assets/teams/Vivek.jpg",
      },
      {
        name: "Ashutosh Rai",
        title: "Core Team",
        img: "src/assets/teams/Ash.jpeg",
      },
      {
        name: "Samyak Shah",
        title: "Core Team",
        img: "src/assets/teams/SAMYAK ASHOK SHAH.jpg",
      },
      {
        name: "Saiprasad Jamdar",
        title: "Core Team",
        img: "src/assets/teams/SAI.jpg",
      },
      {
        name: "Aryan Pandya",
        title: "Core Team",
        img: "src/assets/teams/Aryan pandya.jpeg",
      },
      {
        name: "Shubh Shah",
        title: "Core Team",
        img: "src/assets/teams/Shubh.jpeg",
      },
      {
        name: "Tanish Shah",
        title: "Core Team",
        img: "src/assets/teams/TANISH BHAVITA SHAH.jpg",
      },
      {
        name: "Bhavya Shah",
        title: "Core Team",
        img: "src/assets/teams/BHAVYA BIREN SHAH.jpeg",
      },
      {
        name: "Pranjal Wadher",
        title: "Core Team",
        img: "src/assets/teams/PRANJAL_YOGESH_WADHER.jpg",
      }, 
    ],
  },
  {
    designation: "Volunteers",
    members: [
      {
        name: "Manasi Chaudhari",
        title: "Volunteer",
        img: "src/assets/teams/Manasi.jpg",
      },
      {
        name: "Harshal Shah",
        title: "Volunteer",
        img: "src/assets/teams/HARSHAL SHAH.jpeg",
      },
      {
        name: "Laksh Jain",
        title: "Volunteer",
        img: "src/assets/teams/LAKSH SANJAY JAIN.jpeg",
      },
      {
        name: "Hetansh Bhadra",
        title: "Volunteer",
        img: "src/assets/teams/HETANSH_BHADRA.jpg",
      },
      {
        name: "Parth Bhanushali",
        title: "Volunteer",
        img: "src/assets/teams/Parth Bhanushali.jpg",
      },
      {
        name: "Dhruv Ghanchi",
        title: "Volunteer",
        img: "src/assets/teams/DHRUV GHANCHI.jpg",
      },
      {
        name: "Taher Bagichawala",
        title: "Volunteer",
        img: "src/assets/teams/TAHER BAGICHAWALA.jpg",
      },
      {
        name: "Akash Jadhav",
        title: "Volunteer",
        img: "/src/assets/teams/AKASH JADHAV.jpg",
      },
      {
        name: "Manas Javiya",
        title: "Volunteer",
        img: "src/assets/teams/Manas Javiya.jpg",
      },
      {
        name: "Shardul Sharma",
        title: "Volunteer",
        img: "src/assets/teams/SHARDUL SHARMA.jpg",
      },
      {
        name: "Vishnu Patil",
        title: "Volunteer",
        img: "src/assets/teams/VISHNU PATIL.jpg",
      },
      {
        name: "Harshal Waghela",
        title: "Volunteer",
        img: "src/assets/teams/HARSHAL WAGHELA.jpg",
      },
      {
        name: "Abhishek Yadav",
        title: "Volunteer",
        img: "src/assets/teams/ABHISHEK JAIPRAKASH YADAV.jpg",
      },
      {
        name: "Manav Visaria",
        title: "Volunteer",
        img: "src/assets/teams/MANAV VISARIA.png",
      },
      {
        name: "Smit Solaskar",
        title: "Volunteer",
        img: "src/assets/teams/smit solaskar.jpeg",
      },
      {
        name: "Anand Raghvani",
        title: "Volunteer",
        img: "src/assets/teams/ANAND RAGHVANI.png",
      },
      {
        name: "Jayesh Patel",
        title: "Volunteer",
        img: "src/assets/teams/PATEL JAYESH.jpeg",
      },
      {
        name: "Jay Tripathi",
        title: "Volunteer",
        img: "src/assets/teams/JAY TRIPATHI.jpg",
      },
      {
        name: "Ashlesha Badgujar",
        title: "Volunteer",
        img: "src/assets/teams/ASHLESHA KAILAS BADGUJAR.jpg",
      },
      {
        name: "Prince Savaniya",
        title: "Volunteer",
        img: "src/assets/teams/Prince.jpeg",
      },
    ],
  },
];

const TeamCard = ({ name, title, img }) => (
  <div className="group hover:saturate-100 saturate-0 transition-[filter] relative w-[248px] h-[318px] bg-[#FAEDE4] font-[\'Robot_Flex\'] border-[#F04E29] rounded-lg shadow-lg hover:shadow-xl flex flex-col justify-between">
    <img
      className="group-hover:rounded-br-[100px] rounded-br-[0px] transition-[border-radius] w-full h-[80%] object-cover rounded-t-lg"
      src={img}
      alt={name}
    />
    <div className="p-4 text-center">
      <p className="text-[#262626] text-lg font-semibold">{name}</p>
      <p className="text-[#777674] text-sm">{title}</p>
    </div>
    <svg
      className="group-hover:opacity-100 opacity-0 transition-opacity absolute right-[10px] bottom-[10px]"
      xmlns="http://www.w3.org/2000/svg"
      width="45"
      height="64"
      viewBox="0 0 45 64"
      fill="none"
    >
      <path
        d="M5.67927 0.685928C5.66838 0.658706 5.65749 0.636925 5.65749 0.636925L3.81168 1.12696C5.55403 11.7281 0.588324 15.4905 0.375974 15.6484L1.49217 17.2056C1.69363 17.0641 5.49414 14.2654 6.03318 7.14353C9.0333 14.2545 13.0244 20.1731 17.1298 24.774C17.059 24.8774 16.9882 24.9754 16.9229 25.0789C14.3311 29.0645 14.0861 34.651 16.1933 41.6912C18.6271 49.8203 24.5239 57.748 32.3754 63.4434L33.5025 61.8916C25.9886 56.4358 20.3477 48.8729 18.0336 41.1358C16.1388 34.8089 16.2913 29.6526 18.4692 26.2114C21.7035 29.5927 24.9432 32.1518 27.7636 33.8288C33.8945 37.4659 38.2232 36.377 40.2541 35.4078C42.4919 34.3406 44.1254 32.375 44.414 30.4094C44.4575 30.1099 44.4793 29.805 44.4793 29.5001C44.4793 27.5509 43.5864 25.5853 41.9039 23.8756C38.4628 20.3691 32.713 18.7465 26.5276 19.5306C23.1518 19.9607 20.3695 21.2457 18.3603 23.2821C14.4455 18.8554 10.645 13.1655 7.77554 6.34314C9.95348 8.22706 13.2476 10.2199 18.1425 11.5266L18.638 9.67539C9.24565 7.16531 6.28364 1.94369 5.75005 0.838382C5.73371 0.783935 5.71193 0.729488 5.6956 0.669594L5.67382 0.669594L5.67927 0.685928Z"
        fill="#F04E29"
      />
    </svg>
  </div>
);

const Teams = () => (
  <Section>
    <div className="p-8 max-w-7xl mx-auto text-center">
      {teamData.map((section) => (
        <div key={section.designation} className="mb-16">
          <h2 className="text-4xl font-bold mb-8 text-center border-b-4 border-[#F04E29] inline-block pb-2">
            {section.designation}
          </h2>
          <div className="flex flex-wrap justify-center gap-8">
            {section.members.map((member) => (
              <TeamCard key={member.name} {...member} />
            ))}
          </div>
        </div>
      ))}
    </div>
  </Section>
);

export default Teams;
