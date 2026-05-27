# JPJ Fix — project commands.
# The website is an Astro app in ./site (bilingual es/en, Direction B "Bright Studio").
# Usage: `make` (or `make help`) to list targets.

SITE := site
NPM  := npm

.DEFAULT_GOAL := help
.PHONY: help setup dev build serve prod preview clean clean-all check

help: ## Show this help
	@echo "JPJ Fix — make targets:"
	@grep -E '^[a-zA-Z_-]+:.*?## .*$$' $(MAKEFILE_LIST) \
		| awk 'BEGIN{FS=":.*?## "}{printf "  \033[36m%-10s\033[0m %s\n", $$1, $$2}'

# Auto-install deps when package.json is newer than node_modules.
$(SITE)/node_modules: $(SITE)/package.json
	cd $(SITE) && $(NPM) install
	@touch $(SITE)/node_modules

setup: $(SITE)/node_modules ## Install dependencies (site/)

dev: $(SITE)/node_modules ## Start dev server with HMR (http://localhost:4321 -> /es/)
	cd $(SITE) && $(NPM) run dev

build: $(SITE)/node_modules ## Production build -> site/dist/
	cd $(SITE) && $(NPM) run build

serve: ## Serve the existing production build (run `make build` first)
	cd $(SITE) && $(NPM) run preview

prod: build ## Fresh production build, then serve it locally
	cd $(SITE) && $(NPM) run preview

preview: serve ## Alias for `serve`

clean: ## Remove build output (dist/, .astro/)
	rm -rf $(SITE)/dist $(SITE)/.astro

clean-all: clean ## Also remove installed dependencies
	rm -rf $(SITE)/node_modules
