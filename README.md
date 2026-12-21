# Lumatic
A pet peeve turned pet project. Or, more formally, a lightweight web tool to create and visualize 
accessible color themes for web developers.

## Vision
- Node-based view of themes to easily visualize the flow of colors from swatches to contexts
- Spatial view of themes to visualize contrast magnitudes between the foreground and background colors of created contexts
- Accessible contrast tests applied to color contexts in real-time, facilitating manual, live adjustments
- Contrast solver for existing color palettes to achieve desired accessibility standards
- Import/export to/from CSS

## Motivation
As I've worked on my monochromatic portfolio website, I've found it incredibly tedious to develop a 
theme that fits my desired, custom color palette while maintaining visual accessibility. 

Standalone 
theme generators, visualizers, and accessibility checkers require you to constantly switch tabs as 
you solve what's effectively a multi-dimensional optimization problem packaged in a different 
number system. This drove me crazy. 

So, as any rational developer does, I sought to fix my personal 
pet peeve with a brand new pet project. Thus, Lumatic is born: the accessible theme tool for people 
crazy about colors, built by someone crazy enough to take on yet another side project.

## How it Works
As this is way early in development, much is subject to change. However, the general mental model
I'm assuming here attempts to reflect the traditional approach to theme building:

```mermaid
classDiagram
    class OklchColor {
        <<datatype>>
    }

    class Swatch {
        +String id
        +String colorName
        +OklchColor colorCode
    }

    class Switch {
        +String id
        +String name
        +String lightColorId
        +String darkColorId
    }

    class Context {
        +String id
        +String name
        +String bgColorId
        +String fgColorId
    }

    Swatch "1" *-- "1" OklchColor : contains
    Switch "*" ..> "2" Swatch : references by ID
    Context "*" ..> "0..2" Swatch : may reference by ID
    Context "*" ..> "0..2" Switch : may reference by ID
```
