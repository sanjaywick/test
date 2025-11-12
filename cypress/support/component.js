import "./commands"
import { mount } from "cypress/react18"
import Cypress from "cypress"
import { beforeEach } from "mocha"
import { cy } from "cypress"

// Augment the Cypress namespace to include type definitions for
// your custom command.
// Alternatively, can be defined in cypress/support/component.d.ts
// with a <reference path="./component" /> at the top of your spec.

Cypress.Commands.add("mount", mount)

// Example use:
// cy.mount(<MyComponent />)

// Add global styles for component testing
import "../../app/globals.css"

// Mock Next.js router for component tests
beforeEach(() => {
  cy.window().then((win) => {
    win.next = {
      router: {
        push: cy.stub(),
        replace: cy.stub(),
        prefetch: cy.stub().resolves(),
        back: cy.stub(),
        reload: cy.stub(),
        pathname: "/",
        query: {},
        asPath: "/",
      },
    }
  })
})
