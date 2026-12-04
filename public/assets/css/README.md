# CSS

| File/folder | Contains | Depends on | Edit when |
|---|---|---|---|
| tokens.css | Shared design variables | None | Changing project-wide design values |
| base.css | Global browser defaults | tokens.css | Changing base element styles |
| layout.css | Application shell and responsive layout | tokens.css | Changing region layout |
| components/ | One stylesheet per UI region | tokens.css | Changing a component |
| pages/ | Page-specific styles, currently empty | tokens.css | Adding a standalone page |
