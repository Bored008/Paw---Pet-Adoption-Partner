const fs = require('fs');
const parser = require('@babel/parser');
const traverse = require('@babel/traverse').default;
const generate = require('@babel/generator').default;
const t = require('@babel/types');

const code = fs.readFileSync('src/views/Landing/LandingPage.jsx', 'utf-8');

const ast = parser.parse(code, {
  sourceType: 'module',
  plugins: ['jsx'],
});

const components = new Map(); // name -> AST node
const dependencies = new Map(); // name -> Set of names
const imports = [];
let defaultExportName = null;

// First pass: collect all components and imports
traverse(ast, {
  ImportDeclaration(path) {
    imports.push(path.node);
  },
  FunctionDeclaration(path) {
    const name = path.node.id?.name;
    if (name) {
      components.set(name, path.node);
      
      // Find dependencies
      const deps = new Set();
      path.traverse({
        JSXIdentifier(innerPath) {
          if (innerPath.node.name && /^[A-Z]/.test(innerPath.node.name)) {
            deps.add(innerPath.node.name);
          }
        },
        CallExpression(innerPath) {
          if (innerPath.node.callee.name && /^[A-Z]/.test(innerPath.node.callee.name)) {
            deps.add(innerPath.node.callee.name);
          }
        }
      });
      dependencies.set(name, deps);
    }
  },
  ExportNamedDeclaration(path) {
    if (path.node.declaration && path.node.declaration.type === 'FunctionDeclaration') {
      const name = path.node.declaration.id.name;
      components.set(name, path.node.declaration);
      
      const deps = new Set();
      path.traverse({
        JSXIdentifier(innerPath) {
          if (innerPath.node.name && /^[A-Z]/.test(innerPath.node.name)) {
            deps.add(innerPath.node.name);
          }
        }
      });
      dependencies.set(name, deps);
    }
  },
  ExportDefaultDeclaration(path) {
    if (path.node.declaration.type === 'FunctionDeclaration') {
      const name = path.node.declaration.id.name;
      defaultExportName = name;
      components.set(name, path.node.declaration);
      
      const deps = new Set();
      path.traverse({
        JSXIdentifier(innerPath) {
          if (innerPath.node.name && /^[A-Z]/.test(innerPath.node.name)) {
            deps.add(innerPath.node.name);
          }
        }
      });
      dependencies.set(name, deps);
    }
  }
});

function getTransitiveDeps(name, visited = new Set()) {
  if (visited.has(name)) return visited;
  visited.add(name);
  const deps = dependencies.get(name) || new Set();
  for (const dep of deps) {
    if (components.has(dep)) {
      getTransitiveDeps(dep, visited);
    }
  }
  return visited;
}

function generateFileContent(entryComponentNames) {
  const allDeps = new Set();
  for (const name of entryComponentNames) {
    const deps = getTransitiveDeps(name);
    for (const d of deps) allDeps.add(d);
  }

  // Filter imports (naive check if the import string is used in the text of the nodes)
  const usedImports = imports.filter(imp => {
    // Keep next/navigation, react, next/link always
    const source = imp.source.value;
    if (source === 'react' || source === 'next/navigation' || source === 'next/link') return true;
    
    // Check if imported identifiers are used
    let isUsed = false;
    for (const specifier of imp.specifiers) {
      const localName = specifier.local.name;
      for (const compName of allDeps) {
        const compNode = components.get(compName);
        const codeStr = generate(compNode).code;
        if (codeStr.includes(localName)) {
          isUsed = true;
          break;
        }
      }
    }
    return isUsed;
  });

  const fileAst = t.file(t.program([
    t.expressionStatement(t.stringLiteral("use client")),
    ...usedImports,
    ...Array.from(allDeps).map(name => {
      let node = components.get(name);
      if (entryComponentNames.includes(name)) {
        node = t.exportNamedDeclaration(node);
      }
      return node;
    })
  ]));

  return generate(fileAst).code;
}

// Write the sections
const sections = {
  'LandingNavBar.jsx': ['LandingNavBar'],
  'Footer.jsx': ['Footer'],
  'HeroSection.jsx': ['HeroSection'],
  'HowItWorks.jsx': ['HowItWorks'],
  'FaqSection.jsx': ['Faq'],
  'PetCare.jsx': ['PetCare'],
  'MiscSections.jsx': ['Group8', 'Button', 'AdoptNowButton', 'PetFootpeint']
};

if (!fs.existsSync('src/views/Landing/sections')) {
  fs.mkdirSync('src/views/Landing/sections', { recursive: true });
}

for (const [filename, entries] of Object.entries(sections)) {
  const content = generateFileContent(entries);
  fs.writeFileSync(`src/views/Landing/sections/${filename}`, content);
  console.log(`Written ${filename}`);
}

// Generate the new LandingPage.jsx
const mainContent = `
"use client";
import React, { useState, useEffect } from "react";
import { LandingNavBar } from "./sections/LandingNavBar";
import { Footer } from "./sections/Footer";
import { HeroSection } from "./sections/HeroSection";
import { HowItWorks } from "./sections/HowItWorks";
import { Faq } from "./sections/FaqSection";
import { PetCare } from "./sections/PetCare";
import { Group8, Button, AdoptNowButton, PetFootpeint } from "./sections/MiscSections";
import svgPaths from "./svg-l8a5nkkvbb";

export default function LandingPage() {
  const [activePage, setActivePage] = useState("home");
  const [faqExtraHeight, setFaqExtraHeight] = useState(0);

  const onHeightChange = (height) => {
    // console.log("Height changed:", height);
  };

  useEffect(() => {
    if (onHeightChange) {
      onHeightChange(5361 + faqExtraHeight);
    }
  }, [faqExtraHeight, onHeightChange]);

  return (
    <div
      className="relative w-[1440px] mx-auto overflow-hidden bg-transparent transition-all duration-300"
      style={{ height: 5361 + faqExtraHeight }}
      data-name="pet adoption landing page"
    >
      <LandingNavBar activePage="home" />
      <Group8 />
      <Button />
      <AdoptNowButton />
      <HeroSection />
      <div
        className="absolute h-[104.478px] left-[-0.16px] top-[1026.99px] w-[1441.295px]"
        data-name="Union"
      >
        <svg
          className="absolute block inset-0 size-full"
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 1441.3 104.478"
        >
          <path
            d={svgPaths.p3cd28c00}
            fill="var(--fill-0, #070707)"
            id="Union"
          />
        </svg>
      </div>
      <HowItWorks />
      <PetFootpeint />
      <Faq setFaqExtraHeight={setFaqExtraHeight} />
      <PetCare />
      <div className="absolute bottom-0 left-0 w-full">
        <Footer />
      </div>
    </div>
  );
}
`;
fs.writeFileSync('src/views/Landing/LandingPage.jsx', mainContent);
console.log('Written LandingPage.jsx');
