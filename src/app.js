import React, { createContext, useContext, useEffect, useRef, useState } from "react";
import { hydrateRoot } from "react-dom/client";
import { createPortal } from "react-dom";

const MotionContext = createContext(false);

const navSections = [
  { id: "top", label: "SA." },
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "stack", label: "Skills" },
  { id: "contact", label: "Contact" }
];

const boneScrewGallery = [
  {"src":"images/bone-screw-mesh-composite-v2.png","thumbnail":"images/bone-screw-gallery/mesh-overview-thumb.webp","title":"Bone–screw finite element meshes","alt":"Side-by-side high-resolution bone-screw finite element meshes"},
  {"src":"images/bone-screw-gallery/aug27-le33-01.gif","title":"Axial strain (LE33) · Screw Pullout (Without Cortical Bone)","alt":"Axial strain (LE33) · Screw Pullout (Without Cortical Bone)"},
  {"src":"images/bone-screw-gallery/aug27-le33-02.gif","title":"Axial strain (LE33) · Screw Pullout (Without Cortical Bone)","alt":"Axial strain (LE33) · Screw Pullout (Without Cortical Bone)"},
  {"src":"images/bone-screw-gallery/aug27-principal-strain.gif","title":"Maximum principal strain · Screw Pullout (With Cortical Bone)","alt":"Maximum principal strain · Screw Pullout (With Cortical Bone)"},
  {"src":"images/bone-screw-gallery/aug27-le33-03.gif","title":"Axial strain (LE33) · Screw Pullout (With Cortical Bone)","alt":"Axial strain (LE33) · Screw Pullout (With Cortical Bone)"},
  {"src":"images/bone-screw-gallery/aug13-le33-02.gif","title":"Axial strain (LE33) · Bone Under Compression","alt":"Axial strain (LE33) · Bone Under Compression"},
  {"src":"images/bone-screw-gallery/aug13-le33-01.gif","title":"Axial strain (LE33) · Bone Under Tension","alt":"Axial strain (LE33) · Bone Under Tension"},
  {"src":"images/bone-screw-gallery/matlab-geometry.png","title":"Trabecular bone geometry (MATLAB)","alt":"Trabecular bone geometry (MATLAB)"},
  {"src":"images/bone-screw-gallery/trabecular-geometry.png","title":"Trabecular bone geometry (Blender)","alt":"Trabecular bone geometry (Blender)"},
  {"src":"images/bone-screw-gallery/screw-side.png","title":"Screw geometry · side view","alt":"Screw geometry · side view"},
  {"src":"images/bone-screw-gallery/screw-head.png","title":"Screw geometry · head view","alt":"Screw geometry · head view"}
].map((item) => ({
  ...item,
  animated: item.src.endsWith(".gif"),
  thumbnail: item.thumbnail || item.src.replace(/\.(png|gif)$/, "-thumb.webp"),
  poster: item.src.endsWith(".gif") ? item.src.replace(/\.gif$/, "-poster.webp") : item.src
}));

const vehicleGallery = [
  {
    "src": "images/autonomous-robot.jpg",
    "thumbnail": "images/vehicle-gallery/vehicle-thumb.webp",
    "title": "Autonomous Multi-Mode Vehicle",
    "alt": "Assembled autonomous vehicle with ultrasonic turret and differential-drive wheels"
  },
  {
    "src": "images/vehicle-gallery/isometric-assembly.png",
    "thumbnail": "images/vehicle-gallery/isometric-assembly-thumb.webp",
    "title": "Isometric CAD view of Full Assembly",
    "alt": "Isometric CAD view of Full Assembly"
  },
  {
    "src": "images/vehicle-gallery/wheel-configuration.png",
    "thumbnail": "images/vehicle-gallery/wheel-configuration-thumb.webp",
    "title": "Bottom View of Vehicle Displaying Wheel Configuration",
    "alt": "Bottom View of Vehicle Displaying Wheel Configuration"
  },
  {
    "src": "images/vehicle-gallery/dimensioned-assembly.png",
    "thumbnail": "images/vehicle-gallery/dimensioned-assembly-thumb.webp",
    "title": "Dimensioned Drawing of Full Assembly",
    "alt": "Dimensioned Drawing of Full Assembly"
  },
  {
    "src": "images/vehicle-gallery/wiring-schematic.jpg",
    "thumbnail": "images/vehicle-gallery/wiring-schematic-thumb.webp",
    "title": "Wiring Schematic",
    "alt": "Wiring Schematic"
  },
  {
    "src": "images/vehicle-gallery/control-algorithm.jpg",
    "thumbnail": "images/vehicle-gallery/control-algorithm-thumb.webp",
    "title": "Control Algorithm",
    "alt": "Control Algorithm"
  }
];

const turbopropGallery = [
  {
    "src": "images/turboprop-gallery/flight-envelope.png",
    "thumbnail": "images/turboprop-gallery/flight-envelope-thumb.webp",
    "title": "Flight Envelope",
    "alt": "Flight Envelope across flight speed and altitude"
  },
  {
    "src": "images/turboprop-gallery/thrust.png",
    "thumbnail": "images/turboprop-gallery/thrust-thumb.webp",
    "title": "Thrust Surface Plot",
    "alt": "Thrust Surface Plot across flight speed and altitude"
  },
  {
    "src": "images/turboprop-gallery/power.png",
    "thumbnail": "images/turboprop-gallery/power-thumb.webp",
    "title": "Power Surface Plot",
    "alt": "Power Surface Plot across flight speed and altitude"
  },
  {
    "src": "images/turboprop-gallery/ebsfc.png",
    "thumbnail": "images/turboprop-gallery/ebsfc-thumb.webp",
    "title": "EBSFC Surface Plot",
    "alt": "EBSFC Surface Plot across flight speed and altitude"
  },
  {
    "src": "images/turboprop-gallery/thermodynamic-efficiency.png",
    "thumbnail": "images/turboprop-gallery/thermodynamic-efficiency-thumb.webp",
    "title": "Thermodynamic Efficiency Surface Plot",
    "alt": "Thermodynamic Efficiency Surface Plot across flight speed and altitude"
  },
  {
    "src": "images/turboprop-gallery/propulsive-efficiency.png",
    "thumbnail": "images/turboprop-gallery/propulsive-efficiency-thumb.webp",
    "title": "Propulsive Efficiency Surface Plot",
    "alt": "Propulsive Efficiency Surface Plot across flight speed and altitude"
  },
  {
    "src": "images/turboprop-gallery/overall-efficiency.png",
    "thumbnail": "images/turboprop-gallery/overall-efficiency-thumb.webp",
    "title": "Overall Efficiency Surface Plot",
    "alt": "Overall Efficiency Surface Plot across flight speed and altitude"
  }
];

const clampGallery = [
  {
    "src": "images/c-clamp-gallery/1.png",
    "thumbnail": "images/c-clamp-gallery/1-thumb.webp",
    "title": "Completed C-Clamp · Handheld View",
    "alt": "Completed C-Clamp · Handheld View"
  },
  {
    "src": "images/c-clamp-gallery/2.png",
    "thumbnail": "images/c-clamp-gallery/2-thumb.webp",
    "title": "C-Clamp · Engraving and Thread Detail",
    "alt": "C-Clamp · Engraving and Thread Detail"
  },
  {
    "src": "images/c-clamp-gallery/3.png",
    "thumbnail": "images/c-clamp-gallery/3-thumb.webp",
    "title": "C-Clamp · Front View",
    "alt": "C-Clamp · Front View"
  },
  {
    "src": "images/c-clamp-gallery/4.png",
    "thumbnail": "images/c-clamp-gallery/4-thumb.webp",
    "title": "C-Clamp · Extended Screw",
    "alt": "C-Clamp · Extended Screw"
  }
];

const suspensionGallery = [
  {
    "src": "images/suspension-gallery/vehicle-parameters.png",
    "thumbnail": "images/suspension-gallery/vehicle-parameters-thumb.webp",
    "title": "Tesla Model 3 · Nominal Parameters",
    "alt": "Tesla Model 3 · Nominal Parameters"
  },
  {
    "src": "images/suspension-gallery/free-body-diagrams.png",
    "thumbnail": "images/suspension-gallery/free-body-diagrams-thumb.webp",
    "title": "Free Body Diagrams",
    "alt": "Free Body Diagrams"
  },
  {
    "src": "images/suspension-gallery/road-bump.png",
    "thumbnail": "images/suspension-gallery/road-bump-thumb.webp",
    "title": "Road Bump Profile",
    "alt": "Implemented Road Bump Model"
  },
  {
    "src": "images/suspension-gallery/baseline.png",
    "thumbnail": "images/suspension-gallery/baseline-thumb.webp",
    "title": "Baseline Motion",
    "alt": "Baseline Motion"
  },
  {
    "src": "images/suspension-gallery/optimized-motion.png",
    "thumbnail": "images/suspension-gallery/optimized-motion-thumb.webp",
    "title": "Final Optimized Motion",
    "alt": "Final Optimized Motion"
  }
];

const wgmGallery = [
  {"src":"images/wgm-gallery/cover.png","thumbnail":"images/wgm-gallery/cover-thumb.webp","title":"Optical Wall Shear Stress Sensor · Close-Up","alt":"Close-up of the optical wall shear stress sensor assembly"},
  {
    "src": "images/wgm-gallery/cad-membrane.png",
    "thumbnail": "images/wgm-gallery/cad-membrane-thumb.webp",
    "title": "Revised CAD Design · Membrane Beneath the Brass Plate",
    "alt": "Revised CAD Design · Membrane Beneath the Brass Plate"
  },
  {
    "src": "images/wgm-gallery/fiber-assembly.png",
    "thumbnail": "images/wgm-gallery/fiber-assembly-thumb.webp",
    "title": "Optical Fiber and Microsphere Assembly",
    "alt": "Optical Fiber and Microsphere Assembly"
  },
  {
    "src": "images/wgm-gallery/sensor-assembly.png",
    "thumbnail": "images/wgm-gallery/sensor-assembly-thumb.webp",
    "title": "Physical Sensor Assembly",
    "alt": "Physical Sensor Assembly"
  },
  {
    "src": "images/wgm-gallery/floating-element.png",
    "thumbnail": "images/wgm-gallery/floating-element-thumb.webp",
    "title": "Beam-Based Floating Element Schematic",
    "alt": "Beam-Based Floating Element Schematic"
  },
  {
    "src": "images/wgm-gallery/sensor-views.png",
    "thumbnail": "images/wgm-gallery/sensor-views-thumb.webp",
    "title": "Sensor Model · General and Section Views",
    "alt": "Sensor Model · General and Section Views"
  }
];

const bridgeGallery = [
  {
    "src": "images/bridge-gallery/cover.png",
    "thumbnail": "images/bridge-gallery/cover-thumb.webp",
    "title": "Completed Howe Truss Paper Bridge",
    "alt": "Completed Howe Truss Paper Bridge"
  },
  {
    "src": "images/bridge-gallery/half.jpg",
    "thumbnail": "images/bridge-gallery/half-thumb.webp",
    "title": "Single Truss Side",
    "alt": "Single Truss Side"
  },
  {
    "src": "images/bridge-gallery/assembly.png",
    "thumbnail": "images/bridge-gallery/assembly-thumb.webp",
    "title": "Bridge Assembly",
    "alt": "Bridge Assembly"
  },
  {
    "src": "images/bridge-gallery/truss-simulation.jpg",
    "thumbnail": "images/bridge-gallery/truss-simulation-thumb.webp",
    "title": "Truss Simulation · Axial Force Distribution",
    "alt": "Truss Simulation · Axial Force Distribution"
  },
  {
    "src": "images/bridge-gallery/testing-preparation.jpg",
    "thumbnail": "images/bridge-gallery/testing-preparation-thumb.webp",
    "title": "Load Test Preparation",
    "alt": "Load Test Preparation"
  },
  {
    "src": "images/bridge-gallery/after-testing.png",
    "thumbnail": "images/bridge-gallery/after-testing-thumb.webp",
    "title": "Bridge After Load Testing",
    "alt": "Bridge After Load Testing"
  },
  {
    "src": "images/bridge-gallery/all-bridges.png",
    "thumbnail": "images/bridge-gallery/all-bridges-thumb.webp",
    "title": "Class Bridge Designs",
    "alt": "Class Bridge Designs"
  },
  {
    "src": "images/bridge-gallery/test-view.jpg",
    "thumbnail": "images/bridge-gallery/test-view-thumb.webp",
    "title": "Bridge on the Test Setup",
    "alt": "Bridge on the Test Setup"
  }
];

const windGallery = [
  {
    "src": "images/wind-turbine-blade.jpg",
    "thumbnail": "images/wind-gallery/0-thumb.webp",
    "title": "Wind Turbine Blades",
    "alt": "Wind Turbine Blades"
  },
  {
    "src": "images/wind-gallery/1.png",
    "thumbnail": "images/wind-gallery/1-thumb.webp",
    "title": "Material Families: Tensile Strength vs. Density",
    "alt": "Material Families: Tensile Strength vs. Density"
  },
  {
    "src": "images/wind-gallery/2.png",
    "thumbnail": "images/wind-gallery/2-thumb.webp",
    "title": "Strength-to-Weight Screening",
    "alt": "Strength-to-Weight Screening"
  },
  {
    "src": "images/wind-gallery/3.png",
    "thumbnail": "images/wind-gallery/3-thumb.webp",
    "title": "Shortlisted Strength-to-Weight Candidates",
    "alt": "Shortlisted Strength-to-Weight Candidates"
  },
  {
    "src": "images/wind-gallery/4.png",
    "thumbnail": "images/wind-gallery/4-thumb.webp",
    "title": "Fracture Toughness vs. Density",
    "alt": "Fracture Toughness vs. Density"
  },
  {
    "src": "images/wind-gallery/5.png",
    "thumbnail": "images/wind-gallery/5-thumb.webp",
    "title": "Fracture-Toughness Screening",
    "alt": "Fracture-Toughness Screening"
  },
  {
    "src": "images/wind-gallery/6.png",
    "thumbnail": "images/wind-gallery/6-thumb.webp",
    "title": "Density Limit: 1,800 kg/m³",
    "alt": "Density Limit: 1,800 kg/m³"
  },
  {
    "src": "images/wind-gallery/7.png",
    "thumbnail": "images/wind-gallery/7-thumb.webp",
    "title": "Density and Water-Durability Criteria",
    "alt": "Density and Water-Durability Criteria"
  },
  {
    "src": "images/wind-gallery/8.png",
    "thumbnail": "images/wind-gallery/8-thumb.webp",
    "title": "Fatigue Strength at 10⁷ Cycles",
    "alt": "Fatigue Strength at 10⁷ Cycles"
  },
  {
    "src": "images/wind-gallery/9.png",
    "thumbnail": "images/wind-gallery/9-thumb.webp",
    "title": "Thermal Expansion and Service Temperature",
    "alt": "Thermal Expansion and Service Temperature"
  },
  {
    "src": "images/wind-gallery/10.png",
    "thumbnail": "images/wind-gallery/10-thumb.webp",
    "title": "Material Cost Comparison",
    "alt": "Material Cost Comparison"
  }
];

const headbandGallery = [
  {
    src: "images/headband/prototype.png",
    thumbnail: "images/headband/prototype-thumb.webp",
    alt: "Orange dual-sensor module and yellow rear battery enclosure mounted on a black adjustable headband",
    "title": "Completed Headband Prototype",
    caption: "The front module houses both distance sensors. Wiring along the straps connects the sensors and vibration motors to the rear electronics enclosure."
  },
  {
    src: "images/headband/components.png",
    thumbnail: "images/headband/components-thumb.webp",
    alt: "Labeled headband showing the calibration button, motor housings, two sensors and angle knob",
    "title": "Final Prototype and System Components"
  },
  {
    src: "images/headband/evolution.png",
    thumbnail: "images/headband/evolution-thumb.webp",
    alt: "Three CAD iterations from a rotating knob to a spring mechanism with a reinforced oval grip",
    "title": "Front Sensor Module Design Evolution",
    caption: "After 3D printing and assembly tests, we added a spring-based adjustment mechanism, strengthened the knob connection and extended the enclosure to keep the forward sensor’s field of view clear."
  },
  {
    src: "images/headband/exploded.png",
    thumbnail: "images/headband/exploded-thumb.webp",
    alt: "Exploded and assembled CAD views of the fixed upper housing and rotating lower pod",
    "title": "Front Sensor Module and Exploded Assembly",
    caption: "The dial rotates the lower sensor pod while the upper sensor stays fixed and points forward."
  },
  {
    src: "images/headband/knob.png",
    thumbnail: "images/headband/knob-thumb.webp",
    alt: "Broken printed pins, redesigned rim and groove, and finished adjustment knob",
    "title": "Sensor Angle Adjustment Knob Revisions",
    caption: "After both pins broke, we replaced them with a matching rim and groove. The printed mechanism held all five angle settings."
  },
  {
    src: "images/headband/front-drawing.png",
    thumbnail: "images/headband/front-drawing-thumb.webp",
    alt: "Front assembly drawing showing a 20° to 60° adjustment range in 10° steps",
    "title": "Dimensioned Drawing of Front Sensor Assembly"
  },
  {
    src: "images/headband/battery.png",
    thumbnail: "images/headband/battery-thumb.webp",
    alt: "Loose first print, revised cradle with guide lips and finished sliding lock",
    "title": "Rear Electronics Enclosure and Battery Lock",
    caption: "After measuring the battery holder, we narrowed the cradle from 68.0 to 65.2 mm for a tighter fit and reinforced the sliding lock."
  },
  {
    src: "images/headband/rear-drawing.png",
    thumbnail: "images/headband/rear-drawing-thumb.webp",
    alt: "Rear enclosure drawing showing the 70.50 × 65.20 mm battery cavity",
    "title": "Dimensioned Drawing of Rear Electronics Assembly"
  },
  {
    src: "images/headband/wiring.webp",
    thumbnail: "images/headband/wiring-thumb.webp",
    alt: "Arduino Nano ESP32 wiring to two ToF sensors, calibration button, three motor drivers and buzzer",
    "title": "Electrical System and Wiring Diagram"
  },
  {
    src: "images/headband/logic.webp",
    thumbnail: "images/headband/logic-thumb.webp",
    alt: "An 8 × 8 grid maps left, center and right obstacles to three motors. Drop-offs override directional alerts with two pulses and two beeps.",
    "title": "Obstacle Detection and Feedback Logic"
  },
  {
    src: "images/headband/testing.webp",
    thumbnail: "images/headband/testing-thumb.webp",
    alt: "A tester wearing the headband at measured distances from a hallway wall and a stair landing",
    "title": "Prototype Testing and Verification"
  },
  {
    src: "images/headband/results.webp",
    thumbnail: "images/headband/results-thumb.webp",
    alt: "Ten forward distances, three obstacle directions and eight ground readings matched expectations. Looking up or facing multiple obstacles sometimes caused unexpected alerts.",
    "title": "Experimental Results and Limitations"
  }
];

const projects = [
  {
    slug: "bone-screw",
    groups: ["Simulation", "Research"],
    number: "01",
    title: "Finite Element Analysis of Bone Screw Pullout",
    eyebrow: "Biomechanics · NSF Research",
    description: "I compared strain around screw threads in models of trabecular bone with and without a cortical shell under axial pullout loading.",
    detail: "I generated stochastic Voronoi models of trabecular bone in MATLAB and Blender, then built tetrahedral meshes in Altair HyperMesh. In Abaqus/Standard, I defined material properties, frictional contact, and displacement-controlled screw pullout. I reviewed force–displacement curves and strain fields to investigate how bone structure and screw geometry affect fixation and to identify mesh and convergence issues.",
    tags: ["Abaqus/Standard", "HyperMesh", "MATLAB", "Blender"],
    image: "images/bone-screw-mesh-composite-v2.png",
    alt: "Side-by-side high-resolution bone-screw finite element models",
    gallery: boneScrewGallery
  },
  {
    slug: "headband",
    groups: ["Design", "Mechatronics"],
    number: "02",
    title: "Wearable Obstacle Detection & Feedback System",
    eyebrow: "Senior Design · Assistive Technology",
    description: "I led a team of four that built a headband for people with visual impairments. Its obstacle and drop-off alerts worked as expected in 21 controlled tests.",
    headings: ["Directional feedback", "Drop-off detection", "Mechanical design", "Testing and limitations"],
    detail: [
      "Led a four-person team in the design, development, and testing of a hands-free obstacle detection system for people with visual impairments. The device is designed to supplement traditional mobility aids by providing directional vibration alerts for obstacles ahead and combined vibration and audible alerts for potential drop-offs.",
      "The system uses two time-of-flight (ToF) distance sensors connected to an Arduino Nano ESP32 microcontroller. The forward-facing sensor divides its field of view into 64 detection zones, which are grouped into left, center and right regions. Three vibration motors mounted on the headband indicate the direction of an obstacle. The vibration changes from intermittent to continuous as the wearer moves closer to it.",
      "A second sensor faces downward to detect changes in ground level. Its mounting angle can be adjusted from 20° to 60° in five positions to accommodate different user heights. A calibration button establishes the normal distance to the ground, allowing the system to identify potential drop-offs and alert the wearer through vibration and sound.",
      "The mechanical design includes a custom adjustable sensor mount, a rear electronics enclosure, a removable battery holder with a sliding lock, and individual vibration motor housings. Several 3D-printed prototypes were developed and tested to improve the adjustment mechanism, component fit, sensor clearance and ease of assembly.",
      "The completed prototype was tested in a hallway and at a stair landing. It produced the expected responses across 21 controlled test conditions covering obstacle distance, direction and ground-level changes. Testing also revealed limitations related to head movement and multiple obstacles, identifying areas for further development."
    ],
    tags: ["SolidWorks", "Onshape", "Arduino C++", "Mechanical Design", "3D Printing", "Embedded Systems", "Sensor Integration", "Prototype Testing"],
    image: "images/headband/prototype.png",
    alt: headbandGallery[0].alt,
    gallery: headbandGallery,
    poster: {
      pdf: "images/headband/senior-design-poster.pdf",
      preview: "images/headband/poster-preview.jpg",
      title: "Senior Design Project Poster",
      credit: "New York Institute of Technology · Fall 2026"
    }
  },
  {
    slug: "vehicle",
    groups: ["Design", "Mechatronics"],
    number: "03",
    title: "Autonomous Vehicle with IMU Guidance",
    eyebrow: "Mechatronics",
    description: "A servo-mounted ultrasonic sensor scans the path ahead. The vehicle uses inertial guidance and differential drive to avoid obstacles or follow a person indoors.",
    detail: "I designed the vehicle assembly in SolidWorks and integrated a 3D-printed chassis, motor drivers, and an Arduino controller. A servo turns the ultrasonic sensor to scan for obstacles. The controller uses distance readings and input from an inertial measurement unit (IMU) to steer by varying the wheel speeds. The vehicle can switch between obstacle avoidance and person following.",
    tags: ["Arduino C++", "SolidWorks", "3D printing", "IMU integration", "Ultrasonic sensing", "Servo control", "Differential drive", "Circuit design"],
    image: "images/autonomous-robot.jpg",
    alt: "Student-built autonomous differential-drive robotic vehicle",
    gallery: vehicleGallery
  },
  {
    slug: "turboprop",
    groups: ["Simulation"],
    number: "04",
    diagram: true,
    title: "Turboprop Performance & Flight Envelope",
    eyebrow: "Aerospace Propulsion",
    description: "I mapped thrust, power, fuel consumption, and efficiency against airspeed and altitude to compare operating points across the flight envelope.",
    detail: "I modeled the turboprop Brayton cycle in MATLAB and evaluated the engine at combinations of flight speed and altitude within the flight envelope. I plotted thrust, shaft power, and equivalent brake-specific fuel consumption (EBSFC) alongside thermal, propulsive, and overall efficiency to compare how they change with flight conditions.",
    tags: ["MATLAB", "Brayton cycle", "Efficiency mapping", "Thermodynamics", "Flight envelope"],
    image: "images/combined-engine-performance.png",
    alt: "Combined turboprop thrust, power, fuel consumption, and efficiency plots",
    gallery: turbopropGallery
  },
  {
    slug: "c-clamp",
    groups: ["Design"],
    number: "05",
    title: "Aluminum C-Clamp Fabrication & Manual Machining",
    eyebrow: "Manufacturing & Prototyping",
    description: "Working from engineering drawings, I machined the frame, cut the screw threads on a lathe, and checked dimensions and fit during assembly.",
    detail: "I used engineering drawings to machine an aluminum C-clamp from raw stock. I milled, drilled, and tapped the frame, cut threads on a lathe, and checked the dimensions and fit of the parts during assembly. I observed the instructor program and operate the CNC machine. The finished frame features laser engraving.",
    tags: ["Manual milling", "Lathe threading", "Inspection", "Engineering drawings", "Drilling & tapping", "Assembly", "CNC workflow exposure"],
    image: "images/c-clamp-gallery/1.png",
    alt: "Completed machined and laser-engraved aluminum C-clamp held in hand",
    gallery: clampGallery
  },
  {
    slug: "suspension",
    groups: ["Simulation"],
    number: "06",
    diagram: true,
    title: "Half-Car Suspension & Ride Comfort",
    eyebrow: "Systems Dynamics",
    description: "I varied spring stiffness and damping in a four-degree-of-freedom model to compare wheel motion, body bounce, and pitch over a road bump.",
    detail: "I built a half-car model using nominal Tesla Model 3 parameters. Its four degrees of freedom describe the vertical motion of both wheels, body bounce, and pitch. I derived the equations from free-body diagrams, wrote them in state-space form, and simulated the response to a road bump in MATLAB and Simulink using ode45. I compared baseline and tuned responses to evaluate how stiffness and damping affect ride comfort.",
    tags: ["MATLAB", "Simulink", "State-space modeling", "Vibrations", "System dynamics", "ode45", "Ride comfort"],
    image: "images/suspension-overview.png",
    alt: "Half-car suspension overview with vehicle, dynamics model, road bump, and response plots",
    gallery: suspensionGallery
  },
  {
    slug: "optical-sensor",
    groups: ["Research", "Simulation", "Design"],
    number: "07",
    title: "Optical Wall Shear Stress Sensor",
    eyebrow: "Optical Sensing · UREP Research",
    description: "A stiff membrane limited the sensor’s response. I helped enlarge and reposition it to transfer more motion to a silicone microsphere. We did not measure the change in sensitivity during this phase.",
    detail: "In this sensor, a floating element responds to fluid flow. A beam transmits motion to a PDMS microsphere, where a shift in whispering gallery mode resonance provides the optical signal. I enlarged the membrane and moved it between the brass plate and the supporting ring to allow greater deflection. I modeled the revised assembly in SolidWorks and helped fabricate the microspheres and assemble the sensor. Experimental validation was outside the scope of this phase.",
    tags: ["SolidWorks", "Structural FEA", "Optical sensing", "Whispering gallery modes", "PDMS microspheres", "Sensor assembly"],
    image: "images/wgm-gallery/cover.png",
    alt: "Optical wall shear stress sensor assembly with microsphere sensing element",
    gallery: wgmGallery
  },
  {
    slug: "bridge",
    groups: ["Design", "Simulation"],
    number: "08",
    title: "Howe Truss Paper Bridge",
    eyebrow: "Structural Design & Testing",
    description: "I used a truss simulation to select a 2:1 span-to-height ratio and reinforced the compression members with thicker rolls of paper. The bridge supported the highest load tested in the class.",
    detail: "I modeled a modified Howe truss to distribute axial forces more evenly while keeping the paper bridge light. I used a 2:1 span-to-height ratio, thicker rolls for members in compression, and papier-mâché joints. The bridge supported the highest load tested in the class. Rope contact and load placement affected local deformation, and the test setup limited how much weight we could apply. The ultimate capacity remains unknown.",
    tags: ["Inventor", "Truss analysis", "Load testing", "Statics & mechanics", "Fabrication"],
    image: "images/bridge-gallery/cover.png",
    alt: "Completed modified Howe truss paper bridge",
    gallery: bridgeGallery
  },
  {
    slug: "wind-turbine",
    groups: ["Design"],
    number: "09",
    title: "Wind Turbine Blade Material Selection",
    eyebrow: "Materials Selection",
    description: "I screened materials against a density limit of 1,800 kg/m³ and compared fatigue strength at 10⁷ cycles. Carbon fiber composites ranked highest under the selected criteria, with cost a key tradeoff.",
    detail: "I compared materials reported in the literature with an independent Ashby screening in Ansys GRANTA EduPack. I screened metals, ceramics, and composites for specific strength, fracture toughness, density, and resistance to water. I then compared carbon and glass fiber composites with magnesium alloys on fatigue strength, thermal behavior, and cost. Both approaches favored carbon fiber reinforced polymer under the selected criteria, though cost and manufacturing constraints remained important.",
    tags: ["GRANTA EduPack", "Ashby charts", "Composites", "Fatigue analysis", "Materials selection", "IEC 61400 design context"],
    image: "images/wind-turbine-blade.jpg",
    alt: "Wind turbine rotor and blades viewed from below",
    gallery: windGallery
  },
  {
    slug: "countershaft",
    groups: ["Design"],
    number: "10",
    title: "Countershaft Sizing & Fatigue Analysis",
    eyebrow: "Machine Element Design",
    description: "I used belt loads and bearing reactions to locate the critical section of an AISI 1050 steel shaft. I sized it for combined bending and torsion with a safety factor of three.",
    detail: "I started with the 300 N and 50 N belt tensions on a 320 mm pulley. Their difference acting at a 160 mm radius gave a transmitted torque of 40 N·m. I resolved bearing reactions and bending moments to find the critical shaft section. I then applied the DE-Soderberg criterion to alternating bending and steady torsion, accounting for stress concentrations, notch sensitivity, and the corrected endurance limit of hot-rolled AISI 1050 steel.",
    tags: ["Fatigue analysis", "DE-Soderberg", "Shaft design", "Notch sensitivity", "Bending & torsion", "AISI 1050 steel"],
    image: "images/countershaft-analysis.png",
    alt: "Pulley forces and torque calculations for a two-pulley countershaft",
    gallery: [{ src: "images/countershaft-analysis.png", title: "Pulley loads and torque balance", alt: "Shaft loading diagram and calculation of the 40 N·m torque transmitted between the pulleys" }]
  }
];

const stackRows = [
  ["SolidWorks", "Onshape", "MATLAB / Simulink", "Abaqus/CAE", "HyperMesh"],
  ["Inventor", "AutoCAD", "Arduino C/C++"],
  ["Blender", "Multisim", "GRANTA EduPack", "Excel"]
];

const experiences = [
  { role: "Biomechanics Research Assistant", place: "New York Institute of Technology · Dr. Wei Zeng", date: "May 2026 — Present · Old Westbury, NY · On-Site", copy: "Study how bone porosity, the cortical shell, and screw geometry affect implant fixation in NSF-funded research. Build nonlinear pullout models in Abaqus/Standard and analyze force–displacement curves and strain fields. Investigate mesh quality and contact behavior when a simulation fails to converge." },
  { role: "Optical Sensor Research Assistant", place: "NYIT · Dr. Tindaro Ioppolo · Undergraduate Research and Entrepreneurship Program (UREP)", date: "Sep 2025 — Apr 2026 · Old Westbury, NY · On-Site", copy: "Redesigned the membrane of an optical wall shear stress sensor in SolidWorks to allow greater deflection. Used structural simulation to examine the new geometry and helped fabricate PDMS microspheres and assemble the sensor for future testing." },
  { role: "Peer Tutor", place: "NYIT Office of Academic Success and Enrichment", date: "Mar 2024 — Dec 2026 · Old Westbury, NY · Hybrid", copy: "Supported approximately 15 undergraduates in manufacturing, thermodynamics, CAD, MATLAB, physics, and circuits across two to three tutoring sessions per week. Guided students through engineering problems step by step and helped them use engineering software for coursework. Tracked individual progress and adjusted sessions to address recurring difficulties." },
  { role: "Mathematics Tutor", place: "NYIT Math Resource Center", date: "Oct 2025 — Dec 2026 · Old Westbury, NY · On-Site", copy: "Provided tutoring in precalculus, differential equations, and linear algebra to six students across two weekly sessions. Worked through examples with students and helped them apply the same methods to their coursework. Recorded attendance and progress after each session to identify topics to revisit." }
];

function scrollTargetFor(element) {
  const offset = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
  const maximum = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
  return Math.min(maximum, Math.max(0, window.scrollY + element.getBoundingClientRect().top - offset));
}

function SmoothScroll() {
  const paused = useContext(MotionContext);
  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let current = window.scrollY;
    let target = current;
    let frame = null;
    let destination = null;
    let lastFrameTime = performance.now();

    const limit = (value) => Math.min(Math.max(0, document.documentElement.scrollHeight - window.innerHeight), Math.max(0, value));

    const stop = () => {
      if (frame !== null) cancelAnimationFrame(frame);
      frame = null;
      destination = null;
      current = window.scrollY;
      target = current;
    };

    const finish = () => {
      window.scrollTo(0, target);
      current = target;
      frame = null;
      destination?.focus({ preventScroll: true });
      destination = null;
    };

    const animate = (now) => {
      const elapsed = Math.min(64, Math.max(1, now - lastFrameTime));
      lastFrameTime = now;
      target = destination ? scrollTargetFor(destination) : limit(target);
      const distance = target - current;
      const easing = 1 - Math.pow(1 - (destination ? .105 : .066), elapsed / (1000 / 60));
      current += distance * easing;

      if (Math.abs(distance) < .08) {
        finish();
        return;
      }

      window.scrollTo(0, current);
      frame = requestAnimationFrame(animate);
    };

    const begin = () => {
      if (frame === null) {
        lastFrameTime = performance.now();
        frame = requestAnimationFrame(animate);
      }
    };

    const onWheel = (event) => {
      if (document.querySelector("dialog[open]") || event.defaultPrevented || (motion.matches || paused) || event.ctrlKey || event.shiftKey || Math.abs(event.deltaX) > Math.abs(event.deltaY)) {
        stop();
        return;
      }
      // Leave nested scrolling surfaces in native control.
      for (let node = event.target; node instanceof Element && node !== document.body; node = node.parentElement) {
        if (node.scrollHeight > node.clientHeight && /auto|scroll/.test(getComputedStyle(node).overflowY)) {
          stop();
          return;
        }
      }
      if (destination) stop();
      event.preventDefault();
      if (frame === null) {
        current = window.scrollY;
        target = current;
      }
      const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? window.innerHeight : 1;
      target = limit(target + event.deltaY * unit);
      begin();
    };

    const onAnchorClick = (event) => {
      if (event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || !(event.target instanceof Element)) return;
      const anchor = event.target.closest('a[href^="#"]');
      if (!anchor || anchor.hasAttribute("download") || (anchor.target && anchor.target !== "_self")) return;
      const selector = anchor.getAttribute("href");
      if (!selector || selector === "#") return;
      let element;
      try { element = document.getElementById(decodeURIComponent(selector.slice(1))); } catch { return; }
      if (!element) return;
      event.preventDefault();
      stop();
      destination = element;
      current = window.scrollY;
      target = scrollTargetFor(element);
      if (window.location.hash !== selector) window.history.pushState(null, "", selector);
      if ((motion.matches || paused)) finish();
      else begin();
    };

    const onKeyDown = (event) => {
      if (["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End", " ", "Tab", "Escape"].includes(event.key)) stop();
    };

    const syncNativeScroll = () => {
      if (frame === null) {
        current = window.scrollY;
        target = current;
      }
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("scroll", syncNativeScroll, { passive: true });
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("pointerdown", stop, { passive: true });
    window.addEventListener("touchstart", stop, { passive: true });
    window.addEventListener("popstate", stop);
    window.addEventListener("hashchange", stop);
    window.addEventListener("portfolio:dialog-open", stop);
    motion.addEventListener("change", stop);
    document.addEventListener("click", onAnchorClick);
    return () => {
      stop();
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("scroll", syncNativeScroll);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("pointerdown", stop);
      window.removeEventListener("touchstart", stop);
      window.removeEventListener("popstate", stop);
      window.removeEventListener("hashchange", stop);
      window.removeEventListener("portfolio:dialog-open", stop);
      motion.removeEventListener("change", stop);
      document.removeEventListener("click", onAnchorClick);
    };
  }, [paused]);

  return null;
}

function Reveal({ children, className = "", delay = 0 }) {
  const paused = useContext(MotionContext);
  const ref = useRef(null);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (paused) {
      node.classList.add("is-visible");
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        node.classList.add("is-visible");
        observer.unobserve(node);
      }
    }, { threshold: 0, rootMargin: "100px 0px" });
    observer.observe(node);
    return () => observer.disconnect();
  }, [paused]);
  return <div ref={ref} className={`reveal ${className}`} style={{ "--reveal-delay": `${delay}ms` }}>{children}</div>;
}

function Navbar() {
  const [active, setActive] = useState("top");
  const [open, setOpen] = useState(false);
  const menu = useRef(null);
  const toggle = useRef(null);

  useEffect(() => {
    const sections = navSections.map(({ id }) => document.getElementById(id));
    const update = () => {
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4;
      const marker = Math.min(window.innerHeight * .35, 300);
      const current = sections.filter(el => el.getBoundingClientRect().top <= marker).pop();
      setActive(atEnd ? "contact" : current?.id || "top");
    };
    update();
    const observer = new ResizeObserver(update);
    observer.observe(document.body);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    function dismiss(event) {
      if (!menu.current?.contains(event.target)) setOpen(false);
    }
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
    };
  }, [open]);

  return (
    <header className="nav-shell">
      <nav ref={menu} aria-label="Primary" className="primary-nav frame" onKeyDown={event => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          toggle.current.focus();
        }
      }}>
        <a className="brand" href="#top" aria-label="Shariful Alam — back to top" onClick={() => setOpen(false)}>SA<span>.</span></a>
        <button type="button" className="menu-toggle" ref={toggle} aria-controls="sections" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? "Close" : "Menu"}<svg aria-hidden="true" width="19" height="19" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.7"><path d={open ? "M3 3l14 14M3 17L17 3" : "M1 6h18M1 14h18"}/></svg>
        </button>
        <div id="sections" className={open ? "nav-links open" : "nav-links"}>
          {navSections.slice(1).map(({id, label}) => (
            <a key={id} href={"#" + id} aria-current={active === id ? "location" : undefined} onClick={() => setOpen(false)}>{label}</a>
          ))}
        </div>
        <a href="resume/Shariful-Alam-Resume.pdf" className="nav-resume" target="_blank" rel="noreferrer" onClick={() => setOpen(false)}>Résumé <span aria-hidden="true">↗</span></a>
      </nav>
    </header>
  );
}

function Hero() {
  const paused = useContext(MotionContext);
  const phrases = [
    "Mechanical Design",
    "Nonlinear FEA",
    "Thermal Systems",
    "Flight & Propulsion",
    "Vehicle Dynamics",
    "Robotics & Controls",
    "CAD to Fabrication"
  ];
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [visible, setVisible] = useState(phrases[0]);
  const [deleting, setDeleting] = useState(false);
  const heroRef = useRef(null);
  const backgroundRef = useRef(null);
  const contentRef = useRef(null);

  useEffect(() => {
    const hero = heroRef.current;
    const background = backgroundRef.current;
    const content = contentRef.current;
    if (!hero || !background || !content) return;
    if (paused) {
      background.style.setProperty("--hero-scale", "1");
      background.style.setProperty("--hero-shift", "0px");
      content.style.setProperty("--hero-content-shift", "0px");
      return;
    }
    let frame = null;
    const updateZoom = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        const distance = Math.min(hero.offsetHeight, Math.max(0, -hero.getBoundingClientRect().top));
        const progress = distance / hero.offsetHeight;
        background.style.setProperty("--hero-scale", (1 + progress * .28).toFixed(4));
        background.style.setProperty("--hero-shift", `${(distance * .22).toFixed(2)}px`);
        content.style.setProperty("--hero-content-shift", `${(-distance * .08).toFixed(2)}px`);
        frame = null;
      });
    };
    updateZoom();
    window.addEventListener("scroll", updateZoom, { passive: true });
    window.addEventListener("resize", updateZoom);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", updateZoom);
      window.removeEventListener("resize", updateZoom);
    };
  }, [paused]);

  useEffect(() => {
    if (paused) {
      setPhraseIndex(0);
      setDeleting(false);
      setVisible(phrases[0]);
      return;
    }
    const phrase = phrases[phraseIndex];
    const complete = visible === phrase;
    const empty = visible === "";
    const timeout = setTimeout(() => {
      if (complete && !deleting) setDeleting(true);
      else if (empty && deleting) {
        setDeleting(false);
        setPhraseIndex((value) => (value + 1) % phrases.length);
      } else setVisible(phrase.slice(0, visible.length + (deleting ? -1 : 1)));
    }, complete && !deleting ? 2200 : deleting ? 44 : 82);
    return () => clearTimeout(timeout);
  }, [visible, deleting, phraseIndex, paused]);
  return (
    <section ref={heroRef} id="top" tabIndex={-1} className="hero-section">
      <div ref={backgroundRef} aria-hidden="true" className="hero-background" />
      <div aria-hidden="true" className="hero-scrim" />
      <div className="hero-main frame">
        <div ref={contentRef} className="hero-content">
          <p className="hero-eyebrow">Mechanical Engineer</p>
          <h1 className="hero-title">Shariful Alam</h1>
          <p className="hero-focus">
            <span className="sr-only">Focus areas include {phrases.join(", ")}.</span>
            <span aria-hidden="true">{visible}<span className="caret" /></span>
          </p>
          <p className="hero-statement">Turning complex mechanics into <br />clear models and working hardware.</p>
          <div className="hero-actions">
            <a href="#projects" className="button-primary">View projects <span aria-hidden="true">↓</span></a>
            <a href="#contact" className="button-secondary">Get in touch <span aria-hidden="true">↗</span></a>
          </div>
        </div>
      </div>
      <div className="hero-foot frame">
        <span><svg aria-hidden="true" viewBox="0 0 24 24" width="17" height="17" stroke="currentColor" fill="none" strokeWidth="1.8"><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.6"/></svg>New York, NY</span>
        <i aria-hidden="true"/>
        <a href="#about">About me <span aria-hidden="true">↓</span></a>
      </div>
    </section>
  );
}

function SectionIntro({ index, title }) {
  return (
    <div className="section-intro">
      <span aria-hidden="true">{index}</span>
      <h2 className="section-heading">{title}</h2>
    </div>
  );
}

function About() {
  return (
    <section id="about" tabIndex={-1} className="about-section section-shell">
      <div className="about-layout">
        <Reveal className="portrait-frame">
          <img src="profile/Shariful-Alam.jpg" alt="Md Shariful Alam" loading="lazy" />
        </Reveal>
        <Reveal className="about-copy">
          <SectionIntro index="01" title="About me" />
          <div className="about-body">
            <p>I earned my B.S. in Mechanical Engineering with a minor in Mathematics from New York Institute of Technology in December 2026.</p>
            <p>In my biomechanics research, I use nonlinear finite element analysis to study how bone structure and screw geometry affect implant fixation. In the machine shop, I’ve used engineering drawings to mill parts, cut threads on a lathe, and check the fit of an assembly.</p>
            <p>For my senior design project, I led a four-person team building a wearable obstacle detector. When the pins on our sensor adjustment knob broke, we replaced them with a rim and groove. The revised mechanism held all five angle settings.</p>
          </div>
          <a className="inline-link" href="#experience">Experience &amp; education <span aria-hidden="true">↓</span></a>
        </Reveal>
      </div>
    </section>
  );
}

function ProjectDialog({ project, onClose }) {
  const paused = useContext(MotionContext);
  const dialogRef = useRef(null);
  const thumbnailsRef = useRef(null);
  const backdropPressed = useRef(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const imageButtonRef = useRef(null);
  const closeButtonRef = useRef(null);
  const scrollBeforeZoom = useRef(0);
  const touch = useRef(null);
  const [linkState, setLinkState] = useState("Copy link");
  async function copyLink() {
    try {
      await navigator.clipboard.writeText(window.location.origin + window.location.pathname + window.location.hash);
      setLinkState("Link copied");
    } catch {
      setLinkState("Copy URL from address bar");
    }
  }
  useEffect(() => {
    if (linkState === "Copy link") return;
    const timer = setTimeout(() => setLinkState("Copy link"), 2600);
    return () => clearTimeout(timer);
  }, [linkState]);
  const closeViewer = () => {
    if (expanded) {
      setExpanded(false);
      requestAnimationFrame(() => {
        if (!dialogRef.current) return;
        dialogRef.current.scrollTop = scrollBeforeZoom.current;
        imageButtonRef.current?.focus({ preventScroll: true });
      });
    } else onClose();
  };
  const [playing, setPlaying] = useState(() => !paused);
  const gallery = project.gallery;
  const active = gallery[activeIndex];

  const selectImage = (index) => {
    const next = (index + gallery.length) % gallery.length;
    // The play button disappears when moving from an animation to a still.
    if (!gallery[next].animated && document.activeElement?.classList.contains("gallery-play")) {
      imageButtonRef.current?.focus({ preventScroll: true });
    }
    setActiveIndex(next);
    setPlaying(!paused);
  };

  useEffect(() => {
    const dialog = dialogRef.current;
    const opener = document.activeElement;
    const returnHash = history.state?.returnHash;
    const returnY = window.scrollY;
    const root = document.documentElement;
    const oldRootOverflow = root.style.overflow;
    const oldBodyOverflow = document.body.style.overflow;
    window.dispatchEvent(new Event("portfolio:dialog-open"));
    root.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    dialog.showModal();
    return () => {
      if (dialog.open) dialog.close();
      root.style.overflow = oldRootOverflow;
      document.body.style.overflow = oldBodyOverflow;
      if (opener?.isConnected) opener.focus({ preventScroll: true });
      // Back can align the section fragment instead of keeping the card in view.
      if (location.hash === returnHash) window.scrollTo(0, returnY);
    };
  }, []);

  useEffect(() => {
    const strip = thumbnailsRef.current;
    const item = strip?.children[activeIndex];
    if (!item) return;
    const left = item.offsetLeft;
    const right = left + item.offsetWidth;
    if (left < strip.scrollLeft) strip.scrollTo({ left, behavior: "auto" });
    else if (right > strip.scrollLeft + strip.clientWidth) strip.scrollTo({ left: right - strip.clientWidth, behavior: "auto" });
  }, [activeIndex, expanded]);

  return createPortal(
    <dialog
      ref={dialogRef}
      className={`project-dialog${expanded ? " project-dialog-expanded" : ""}`}
      aria-labelledby="project-dialog-title"
      aria-describedby={expanded ? undefined : "project-dialog-description"}
      onCancel={(event) => { event.preventDefault(); closeViewer(); }}
      onPointerDown={(event) => { backdropPressed.current = event.target === event.currentTarget; }}
      onClick={(event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        const outside = event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom;
        if (backdropPressed.current && event.target === event.currentTarget && outside) closeViewer();
        backdropPressed.current = false;
      }}
      onKeyDown={(event) => {
        if (event.key === "Tab") {
          const controls = [...event.currentTarget.querySelectorAll("button:not([disabled]), a[href]")].filter((button) => button.getClientRects().length);
          const first = controls[0];
          const last = controls[controls.length - 1];
          if (event.shiftKey && document.activeElement === first) {
            event.preventDefault();
            last?.focus();
          } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault();
            first?.focus();
          }
          return;
        }
        if (gallery.length < 2 || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
        if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
          event.preventDefault();
          selectImage(activeIndex + (event.key === "ArrowRight" ? 1 : -1));
        }
      }}
    >
      <header className="project-dialog-header">
        <div>
          <p className="project-dialog-eyebrow">{project.number} · {project.eyebrow}</p>
          <h2 id="project-dialog-title">{project.title}</h2>
        </div>
        <button ref={closeButtonRef} type="button" className="dialog-close" onClick={closeViewer} aria-label={expanded ? "Close enlarged image" : "Close project details"} autoFocus><span aria-hidden="true">×</span></button>
      </header>
      <div className="project-dialog-body">
        {!expanded && <>
          <div className="dialog-tools">
            <button type="button" aria-live="polite" onClick={copyLink}>
              <svg width="17" height="17" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="m9 15 6-6m-4-2 3-3a5 5 0 0 1 7 7l-3 3m-5 3-3 3a5 5 0 0 1-7-7l3-3"/></svg>{linkState}
            </button>
            {Array.isArray(project.detail) && <button type="button" onClick={() => imageButtonRef.current.focus()}>Gallery ↓</button>}
            {project.poster && <button type="button" onClick={() => dialogRef.current.querySelector(".project-documentation").scrollIntoView({block: "end"})}>Poster ↓</button>}
          </div>
          <div className="project-dialog-description" id="project-dialog-description">{Array.isArray(project.detail) ? project.detail[0] : project.detail}</div>
        </>}
        {gallery.length > 0 && <section className="project-gallery" aria-label="Project gallery">
          <figure>
            <button ref={imageButtonRef} type="button" className="gallery-stage" aria-label={(expanded ? "Return to project gallery" : "Enlarge image") + " — " + active.alt} onClick={() => {
              if (expanded) return closeViewer();
              scrollBeforeZoom.current = dialogRef.current.scrollTop;
              dialogRef.current.scrollTop = 0;
              setExpanded(true);
              closeButtonRef.current?.focus({ preventScroll: true });
            }}
              onTouchStart={event => { touch.current = event.touches.length === 1 ? event.touches[0] : null; }}
              onTouchEnd={event => {
                const start = touch.current;
                touch.current = null;
                if (!start || gallery.length < 2) return;
                const end = event.changedTouches[0];
                const dx = start.clientX - end.clientX;
                if (Math.abs(dx) > Math.max(45, 2 * Math.abs(start.clientY - end.clientY))) selectImage(activeIndex + Math.sign(dx));
              }}>
              <img key={`${active.src}-${playing}`} src={active.animated && !playing ? active.poster : active.src} alt={active.alt} />
              {!expanded && <span className="gallery-enlarge-hint">Enlarge ↗</span>}
            </button>
            <figcaption aria-live="polite" aria-atomic="true"><span>{active.title}{active.caption && <span className="gallery-caption">{active.caption}</span>}</span><span className="gallery-count">{activeIndex + 1} / {gallery.length}</span></figcaption>
          </figure>
          {expanded && <a className="full-image-link" href={active.src} target="_blank" rel="noreferrer">Open original image ↗</a>}
          {gallery.length > 1 && <>
            <div className="gallery-controls">
              <button type="button" className="gallery-control" onClick={() => selectImage(activeIndex - 1)} aria-label="Previous image"><span aria-hidden="true">←</span> Previous</button>
              {active.animated && <button type="button" className="gallery-control gallery-play" onClick={() => setPlaying((value) => !value)}>{playing ? "Pause animation" : "Play animation"}</button>}
              <button type="button" className="gallery-control" onClick={() => selectImage(activeIndex + 1)} aria-label="Next image">Next <span aria-hidden="true">→</span></button>
            </div>
            {!expanded && <div ref={thumbnailsRef} className="gallery-thumbnails" aria-label="Choose a gallery image">
              {gallery.map((item, index) => <button key={item.src} type="button" className="gallery-thumbnail" aria-label={`Show image ${index + 1}: ${item.title}`} aria-current={index === activeIndex ? "true" : undefined} onClick={() => selectImage(index)}>
                <img src={item.thumbnail} alt="" loading="lazy" />
                {item.animated && <span>GIF</span>}
              </button>)}
            </div>}
          </>}
        </section>}
        {!expanded && <>
          {Array.isArray(project.detail) && <div className="project-dialog-description">
            {project.detail.slice(1).map((paragraph, i) => <div key={paragraph}>
              <h3>{project.headings[i]}</h3>
              <p>{paragraph}</p>
            </div>)}
          </div>}
          <ul className="tag-list" aria-label="Project skills">{project.tags.map(tag => <li key={tag}>{tag}</li>)}</ul>
        </>}
        {project.poster && !expanded && <section className="project-documentation">
          <h3>Project Documentation</h3>
          <a href={project.poster.pdf} target="_blank" rel="noopener noreferrer">
            <img src={project.poster.preview} width="576" height="432" alt="" />
            <span>
              <strong>{project.poster.title}</strong>
              <span>{project.poster.credit}</span>
              <span className="poster-button">View Full Poster ↗</span>
            </span>
          </a>
        </section>}
      </div>
    </dialog>,
    document.body
  );
}

const filters = ["All", "Simulation", "Design", "Mechatronics", "Research"];

function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [filter, setFilter] = useState("All");
  const visible = projects.filter(project => filter === "All" || project.groups.includes(filter));

  useEffect(() => {
    function syncProject() {
      const match = projects.find(project => location.hash === "#project-" + project.slug);
      if (match) setFilter(current => current === "All" || match.groups.includes(current) ? current : "All");
      setSelectedProject(match || null);
    }
    syncProject();
    window.addEventListener("hashchange", syncProject);
    return () => window.removeEventListener("hashchange", syncProject);
  }, []);

  function showProject(project) {
    history.pushState({ project: project.slug, returnHash: location.hash }, "", "#project-" + project.slug);
    setSelectedProject(project);
  }

  function closeProject() {
    if (history.state?.project === selectedProject.slug) {
      history.back();
    } else {
      history.replaceState(null, "", "#projects");
      const card = document.getElementById("project-" + selectedProject.slug);
      setSelectedProject(null);
      requestAnimationFrame(() => {
        card?.scrollIntoView({block: "center"});
        card?.querySelector("button")?.focus({preventScroll: true});
      });
    }
  }

  return (
    <section id="projects" tabIndex={-1} className="section-shell">
      <SectionIntro index="02" title="Selected projects" />
      <div className="filters">
        <div role="group" aria-label="Filter projects">
          {filters.map(name => <button type="button" key={name} aria-pressed={filter === name} onClick={() => setFilter(name)}>{name}</button>)}
        </div>
        <span role="status">{visible.length} {visible.length === 1 ? "project" : "projects"}</span>
      </div>
      <div className="projects-grid">
        {visible.map(project => (
          <Reveal key={project.slug} className="project-reveal">
            <article id={"project-" + project.slug} className={"project-card project-" + project.slug + (project.diagram ? " project-card-diagram" : "")}>
              <div className="project-media">
                <img src={project.image} srcSet={project.imageSet} sizes="(max-width: 740px) 100vw, (max-width: 1080px) 50vw, 33vw" decoding="async" alt={project.alt} loading="lazy" />
              </div>
              <div className="project-copy">
                <p className="project-category"><span>{project.number}</span>{project.eyebrow}</p>
                <h3 className="project-title">{project.title}</h3>
                <p className="project-summary">{project.description}</p>
                <ul className="tag-list" aria-label="Key skills">
                  {project.tags.slice(0, 3).map(tag => <li key={tag}>{tag}</li>)}
                </ul>
                <button onClick={() => showProject(project)} type="button" className="project-detail-button" aria-haspopup="dialog" aria-label={`View details: ${project.title}`}>
                  View details <span aria-hidden="true">↗</span>
                </button>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
      {selectedProject && <ProjectDialog key={selectedProject.number} project={selectedProject} onClose={closeProject} />}
    </section>
  );
}

const skillGroups = [
  {
    "icon": "M12 2 2.5 7.5v10L12 23l9.5-5.5v-10L12 2ZM2.5 7.5 12 13l9.5-5.5M12 13v10M12 2v11l-9.5 4.5M12 13l9.5 4.5",
    "title": "FEA & Simulation",
    "items": [
      "Abaqus/CAE (Standard)",
      "Altair HyperMesh",
      "Tetrahedral Meshing & Mesh Cleanup",
      "Nonlinear Contact Analysis",
      "Mesh Quality & Convergence Troubleshooting",
      "Ansys GRANTA EduPack",
      "Ashby Selection Charts"
    ]
  },
  {
    "icon": "M3 3v18h18L3 3Zm4 9v5h5l-5-5ZM3 8h2M3 12h2m-2 4h2",
    "title": "CAD & Mechanical Design",
    "items": [
      "SolidWorks (Part/Assembly/Drawing)",
      "Autodesk Inventor",
      "AutoCAD (2D Drafting)",
      "Onshape",
      "Blender Mesh Processing",
      "Engineering Drawings",
      "Free-Body Diagrams",
      "Machine Element Sizing"
    ]
  },
  {
    "icon": "M5 5h14v14H5zM9 9h6v6H9zM9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3",
    "title": "Programming & Mechatronics",
    "items": [
      "MATLAB & Simulink",
      "MATLAB ode45 Solver",
      "Arduino C/C++",
      "IMU, Ultrasonic & Time-of-Flight Sensors",
      "Embedded Control Logic",
      "Basic Circuit Design & Wiring",
      "DC Motor Driver Integration"
    ]
  },
  {
    "icon": "M15 2.5a6 6 0 0 0-6.5 8L3 16a3.54 3.54 0 0 0 5 5l5.5-5.5a6 6 0 0 0 8-7L17 13l-5-1-1-5 4-4.5ZM6 18h.1",
    "title": "Manufacturing & Prototyping",
    "items": [
      "Manual Milling",
      "Lathe & Threading",
      "Drill Press & Hand Tapping",
      "TIG Welding",
      "FDM 3D Printing",
      "Band Saw",
      "Dimensional Inspection",
      "CNC Manufacturing Exposure"
    ]
  },
  {
    "icon": "M2 12h4l3-9 5 18 3-9h5",
    "title": "Mechanical, Thermal & Aerospace Analysis",
    "items": [
      "Vehicle Dynamics & 4-DOF Suspension Modeling",
      "State-Space Modeling & Linearization",
      "Machine Element & Fatigue Analysis",
      "DE-Soderberg Criterion",
      "Structural Force Analysis",
      "Thermodynamic Cycle Analysis",
      "Heat Transfer & Thermal Systems",
      "Turboprop Brayton Cycle Analysis",
      "Flight Envelope Analysis"
    ]
  },
  {
    "icon": "M10 12a2 2 0 1 0 4 0 2 2 0 1 0-4 0M8 7a6 6 0 0 0 0 10m8-10a6 6 0 0 1 0 10M5 4a10 10 0 0 0 0 16M19 4a10 10 0 0 1 0 16",
    "title": "Sensors & Laboratory",
    "items": [
      "Whispering Gallery Mode (WGM)",
      "PDMS Microsphere Fabrication",
      "Optical Sensor Prototyping",
      "Sensor Assembly",
      "Wall Shear Stress Sensing",
      "Microscope Inspection"
    ]
  }
];

function Stack() {
  return (
    <section id="stack" tabIndex={-1} className="stack-section">
      <div className="frame">
        <SectionIntro index="04" title="Technical skills" />
      </div>
      <div className="belts">
        {stackRows.map((row, index) => (
          <div className="marquee" key={row.join("-")}>
            <div className={`marquee-track ${index % 2 ? "is-reverse" : ""}`}>
              {Array(5).fill(row).flat().map((item, itemIndex) => <span className="stack-item" aria-hidden={itemIndex >= row.length ? "true" : undefined} key={`${item}-${itemIndex}`}><i aria-hidden="true">{String(stackRows.slice(0, index).reduce((total, items) => total + items.length, 0) + (itemIndex % row.length) + 1).padStart(2, "0")}</i>{item}<b aria-hidden="true">×</b></span>)}
            </div>
          </div>
        ))}
      </div>
      <div className="frame skill-groups-shell">
        <div className="skill-groups">
          {skillGroups.map((group) => (
            <article className="skill-group" key={group.title}>
              <div className="skill-group-header">
                <svg aria-hidden="true" className="skill-group-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round"><path d={group.icon}/></svg>
                <h3>{group.title}</h3>
              </div>
              <ul className="skill-group-items">
                {group.items.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" tabIndex={-1} className="section-shell border-t border-border">
      <SectionIntro index="03" title="Experience & education" />
      <div className="experience-layout">
        <Reveal className="education-card">
          <p className="section-kicker"><img className="education-logo" src="images/nyit-logo.png" alt="New York Tech logo" />New York Institute of Technology</p>
          <h3 className="mt-8 font-display text-3xl font-semibold tracking-[-.04em]">B.S. Mechanical Engineering</h3>
          <p className="mt-2 text-accent">Minor in Mathematics</p>
          <dl className="education-details">
            <div><dt>Graduated</dt><dd>December 2026</dd></div>
            <div><dt>Cumulative GPA</dt><dd>3.99 / 4.00</dd></div>
            <div><dt>Honors</dt><dd>Presidential Honor List (8 of 8 semesters)</dd></div>
            <div><dt>Recognition</dt><dd>CoECS Dean's Recognition Scholarship (2024-2025 and 2026-2027) · T.K. Steele Scholarship</dd></div>
            <div><dt>Professional Organizations</dt><dd>American Society of Mechanical Engineers (ASME) · Society of Hispanic Professional Engineers (SHPE) · National Society of Black Engineers (NSBE)</dd></div>
          </dl>
        </Reveal>
        <div className="timeline">
          {experiences.map((item, index) => (
            <Reveal key={`${item.role}-${item.place}`} delay={index * 55} className="timeline-item">
              <span className="timeline-dot" />
              <p className="timeline-date">{item.date}</p>
              <h3 className="mt-3 font-display text-xl font-semibold sm:text-2xl">{item.role}</h3>
              <p className="mt-1 text-sm font-medium text-foreground/70">{item.place}</p>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-muted">{item.copy}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const links = [
    { label: "Email", value: "ae.shariful@gmail.com", href: "mailto:ae.shariful@gmail.com" },
    { label: "LinkedIn", value: "linkedin.com/in/sharifulalam1", href: "https://www.linkedin.com/in/sharifulalam1" },
    { label: "Phone", value: "+1 516 808 3987", href: "tel:+15168083987" },
    { label: "Location", value: "Jamaica, New York", href: "https://www.google.com/maps/search/?api=1&query=Jamaica%2C+NY" }
  ];
  return (
    <section id="contact" tabIndex={-1} className="section-shell">
      <SectionIntro index="05" title="Get in touch" />
      <div className="contact-layout">
        <div>
          <p>I’m looking for mechanical engineering roles in design, simulation, thermal systems, manufacturing, and R&amp;D.</p>
          <a className="inline-link" href="resume/Shariful-Alam-Resume.pdf" target="_blank" rel="noreferrer">View résumé <span aria-hidden="true">↗</span></a>
        </div>
        <div className="contact-links">
          {links.map(link => <a key={link.label} href={link.href} target={link.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer"><span>{link.label}</span><strong>{link.value}</strong><i aria-hidden="true">↗</i></a>)}
        </div>
      </div>
    </section>
  );
}

function Footer({ motionPaused, onToggleMotion }) {
  return (
    <footer>
      <div className="footer-content frame">
        <a href="#top" aria-label="Back to top">Back to top <span aria-hidden="true">↑</span></a>
        <p>© 2026 Shariful Alam · All Rights Reserved</p>
        <button type="button" className="motion-toggle" aria-pressed={motionPaused} onClick={onToggleMotion}>{motionPaused ? "Resume motion" : "Pause motion"}</button>
      </div>
    </footer>
  );
}

export function App() {
  const [motionPaused, setMotionPaused] = useState(false);
  useEffect(() => {
    document.documentElement.dataset.motion = motionPaused ? "paused" : "running";
  }, [motionPaused]);
  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setMotionPaused(preference.matches);
    update();
    document.documentElement.classList.add("is-interactive");
    preference.addEventListener("change", update);
    return () => preference.removeEventListener("change", update);
  }, []);
  useEffect(() => {
    // The prerendered page gains controls after hydration, shifting deep links.
    const id = location.hash.slice(1);
    if (!navSections.some(section => section.id === id)) return;
    const target = document.getElementById(id);
    let cancelled = false;
    const align = () => {
      if (!cancelled && location.hash === "#" + id) window.scrollTo(0, scrollTargetFor(target));
    };
    const events = ["pointerdown", "touchstart", "wheel", "keydown", "hashchange"];
    const cancel = () => {
      cancelled = true;
      events.forEach(type => window.removeEventListener(type, cancel));
    };
    events.forEach(type => window.addEventListener(type, cancel, { passive: true }));
    requestAnimationFrame(align);
    document.fonts.ready.then(() => requestAnimationFrame(() => {
      align();
      cancel();
    }));
    return cancel;
  }, []);
  return (
    <MotionContext.Provider value={motionPaused}>
      <SmoothScroll />
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <About />
        <Projects />
        <Experience />
        <Stack />
        <Contact />
      </main>
      <Footer motionPaused={motionPaused} onToggleMotion={() => setMotionPaused((value) => !value)} />
    </MotionContext.Provider>
  );
}

if (typeof document !== "undefined") {
  hydrateRoot(document.getElementById("root"), <App />);
}
