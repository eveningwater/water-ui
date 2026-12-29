import { BaseComponent } from "../../utils/base-component";
import { ArrowIcon, ClearIcon, LoadingIcon } from "@water-ui/icons";
import { SelectProps } from "../../types";
import { applyPosition, computePosition } from "../../utils/position";
import { selectStyles } from "./style";
import "../ew-checkbox";

interface SelectOption {
  value: string | number;
  label: string;
  disabled?: boolean;
  created?: boolean;
}

export class EwSelect extends BaseComponent {
  private selectProps: SelectProps = {};
  private options: SelectOption[] = [];
  private selectedValues: (string | number)[] = [];
  private isOpen: boolean = false;
  private filteredOptions: SelectOption[] = [];
  private searchQuery: string = "";
  private loading: boolean = false;
  private dropdownElement: HTMLElement | null = null;
  private wrapperElement: HTMLElement | null = null;
  private inputElement: HTMLInputElement | null = null;
  private clearButton: HTMLElement | null = null;
  private suffixElement: HTMLElement | null = null;
  private dropdownResizeObserver: ResizeObserver | null = null;
  public remoteMethod?: (query: string) => void;

  protected initProps(): void {
    super.initProps();
    this.selectProps = {
      modelValue:
        this.getAttribute("model-value") || this.getAttribute("value") || "",
      multiple: this.hasAttribute("multiple"),
      disabled: this.hasAttribute("disabled"),
      clearable: this.hasAttribute("clearable"),
      filterable: this.hasAttribute("filterable"),
      loading: this.hasAttribute("loading"),
      placeholder: this.getAttribute("placeholder") || "请选择",
      size: (this.getAttribute("size") as SelectProps["size"]) || "medium",
      noDataText: this.getAttribute("no-data-text") || "暂无数据",
      loadingText: this.getAttribute("loading-text") || "加载中...",
      noMatchText: this.getAttribute("no-match-text") || "无匹配数据",
      multipleLimit: this.getAttribute("multiple-limit")
        ? parseInt(this.getAttribute("multiple-limit")!)
        : undefined,
      collapseTags: this.hasAttribute("collapse-tags"),
      collapseTagsTooltip: this.hasAttribute("collapse-tags-tooltip"),
      maxCollapseTags: this.getAttribute("max-collapse-tags")
        ? parseInt(this.getAttribute("max-collapse-tags")!)
        : 1,
      allowCreate: this.hasAttribute("allow-create"),
      remote: this.hasAttribute("remote"),
      reserveKeyword: this.getAttribute("reserve-keyword") !== "false",
      defaultFirstOption: this.hasAttribute("default-first-option"),
      teleported: this.hasAttribute("teleported"),
      persistentPlaceholder: this.hasAttribute("persistent-placeholder"),
      placement:
        (this.getAttribute("placement") as SelectProps["placement"]) ||
        "bottom",
      tagType:
        (this.getAttribute("tag-type") as SelectProps["tagType"]) || "info",
    };

    // 初始化选中值
    if (this.selectProps.multiple) {
      this.selectedValues = Array.isArray(this.selectProps.modelValue)
        ? (this.selectProps.modelValue as (string | number)[])
        : this.selectProps.modelValue
        ? [this.selectProps.modelValue as string | number]
        : [];
    } else {
      this.selectedValues = this.selectProps.modelValue
        ? [this.selectProps.modelValue as string | number]
        : [];
    }

    this.filteredOptions = [...this.options];
  }

  protected render(): void {
    const { multiple, disabled, clearable, loading, placeholder, filterable } =
      this.selectProps;

    // 只有在没有通过 setOptions 设置选项时才更新选项数据
    if (this.options.length === 0) {
      this.updateOptionsFromChildren();
    } else {
      this.filterOptions();
    }

    // 创建选择器容器
    const selectContainer = this.createElement("div", {
      class: this.getSelectClasses(),
    });

    // 创建选择器包装器
    this.wrapperElement = this.createElement("div", {
      class: "ew-select__wrapper",
    });

    // 添加焦点状态类
    if (this.isOpen) {
      this.wrapperElement.classList.add("ew-select__wrapper--focused");
    }

    // 添加禁用状态类
    if (disabled) {
      this.wrapperElement.classList.add("ew-select__wrapper--disabled");
    }

    // 创建标签容器（多选模式）
    if (multiple) {
      const tagsContainer = this.createElement("div", {
        class: "ew-select__tags",
      });

      // 渲染已选中的标签
      if (
        this.selectProps.collapseTags &&
        this.selectedValues.length > (this.selectProps.maxCollapseTags || 1)
      ) {
        // 显示前几个标签
        for (let i = 0; i < (this.selectProps.maxCollapseTags || 1); i++) {
          const value = this.selectedValues[i];
          const option = this.options.find((opt) => opt.value === value);
          if (option) {
            const tag = this.createTag(option, i);
            tagsContainer.appendChild(tag);
          }
        }

        // 显示折叠提示
        const collapseTag = this.createElement("span", {
          class: "ew-select__tag ew-select__tag--collapse",
        });
        const collapseLabel = this.createElement("span", {
          class: "ew-select__tag-label",
        });
        collapseLabel.textContent = `+${
          this.selectedValues.length - (this.selectProps.maxCollapseTags || 1)
        }`;
        collapseTag.appendChild(collapseLabel);

        if (this.selectProps.collapseTagsTooltip) {
          const hiddenLabels = this.selectedValues
            .slice(this.selectProps.maxCollapseTags)
            .map(
              (value) => this.options.find((opt) => opt.value === value)?.label
            )
            .filter(Boolean)
            .join(", ");
          collapseTag.title = hiddenLabels;
        }

        tagsContainer.appendChild(collapseTag);
      } else {
        // 显示所有标签
        this.selectedValues.forEach((value, index) => {
          const option = this.options.find((opt) => opt.value === value);
          if (option) {
            const tag = this.createTag(option, index);
            tagsContainer.appendChild(tag);
          }
        });
      }

      // 创建输入框（用于搜索）
      if (filterable) {
        this.inputElement = this.createElement("input", {
          type: "text",
          class: "ew-select__input",
          placeholder:
            this.selectedValues.length === 0 ? placeholder || "" : "",
          value: this.searchQuery,
        }) as HTMLInputElement;

        this.inputElement.addEventListener(
          "input",
          this.handleSearchInput.bind(this)
        );
        this.inputElement.addEventListener(
          "keydown",
          this.handleKeydown.bind(this)
        );
        this.inputElement.addEventListener(
          "focus",
          this.handleFocus.bind(this)
        );
        this.inputElement.addEventListener("blur", this.handleBlur.bind(this));

        tagsContainer.appendChild(this.inputElement);
      }

      this.wrapperElement.appendChild(tagsContainer);
    } else {
      // 单选模式
      this.inputElement = this.createElement("input", {
        type: "text",
        class: "ew-select__input",
        placeholder: placeholder || "",
        value: this.getDisplayValue(),
        ...(filterable ? {} : { readonly: "" }),
      }) as HTMLInputElement;

      if (filterable) {
        this.inputElement.addEventListener(
          "input",
          this.handleSearchInput.bind(this)
        );
        this.inputElement.addEventListener(
          "keydown",
          this.handleKeydown.bind(this)
        );
        this.inputElement.addEventListener(
          "focus",
          this.handleFocus.bind(this)
        );
        this.inputElement.addEventListener("blur", this.handleBlur.bind(this));
      } else {
        this.inputElement.addEventListener(
          "click",
          this.handleWrapperClick.bind(this)
        );
        this.inputElement.addEventListener(
          "focus",
          this.handleFocus.bind(this)
        );
        this.inputElement.addEventListener("blur", this.handleBlur.bind(this));
      }

      this.wrapperElement.appendChild(this.inputElement);
    }

    // 添加清除按钮
    if (clearable && !disabled && this.selectedValues.length > 0) {
      this.clearButton = this.createElement("span", {
        class: "ew-select__clear",
      });
      this.clearButton.innerHTML = ClearIcon({ size: "16px" });
      this.clearButton.addEventListener("click", this.handleClear.bind(this));
      this.wrapperElement.appendChild(this.clearButton);
    }

    // 添加后缀图标
    this.suffixElement = this.createElement("span", {
      class: "ew-select__suffix",
    });
    if (loading) {
      this.suffixElement.innerHTML = LoadingIcon({ size: "16px" });
    } else {
      this.suffixElement.innerHTML = ArrowIcon({
        size: "16px",
        direction: this.isOpen ? "up" : "down",
      });
    }
    this.wrapperElement.appendChild(this.suffixElement);

    // 添加点击事件
    this.wrapperElement.addEventListener(
      "click",
      this.handleWrapperClick.bind(this)
    );

    selectContainer.appendChild(this.wrapperElement);

    // 创建下拉菜单
    this.dropdownElement = this.createElement("div", {
      class: "ew-select__dropdown",
    });
    this.renderDropdown();
    selectContainer.appendChild(this.dropdownElement);

    // 清空并重新渲染
    this.shadow.innerHTML = "";

    // 注入样式
    this.injectStyles(selectStyles);

    // 添加容器元素
    this.shadow.appendChild(selectContainer);

    // 重新渲染后保持展开状态，并重新计算下拉位置
    if (this.isOpen) {
      this.dropdownElement?.classList.add("ew-select__dropdown--visible");
      this.updateDropdownPosition();
      this.observeDropdownResize();
    }
  }

  private getSelectClasses(): string {
    const { size, disabled } = this.selectProps;

    const classes = ["ew-select"];

    if (size && size !== "medium") {
      classes.push(`ew-select--${size}`);
    }
    if (disabled) {
      classes.push("ew-select--disabled");
      if (this.wrapperElement) {
        this.wrapperElement.classList.add("ew-select__wrapper--disabled");
      }
    }

    return classes.join(" ");
  }

  private getDisplayValue(): string {
    if (this.selectedValues.length === 0) return "";

    const selectedOption = this.options.find(
      (opt) => opt.value === this.selectedValues[0]
    );
    return selectedOption
      ? selectedOption.label
      : String(this.selectedValues[0]);
  }

  private createTag(option: SelectOption, _index: number): HTMLElement {
    const tag = this.createElement("span", { class: "ew-select__tag" });

    const label = this.createElement("span", { class: "ew-select__tag-label" });
    label.textContent = option.label;
    tag.appendChild(label);

    const closeButton = this.createElement("span", {
      class: "ew-select__tag-close",
    });
    closeButton.innerHTML = "×";
    closeButton.addEventListener("click", (e) => {
      e.stopPropagation();
      this.removeValue(option.value);
    });
    tag.appendChild(closeButton);

    // 添加 tooltip
    if (this.selectProps.collapseTagsTooltip) {
      tag.title = option.label;
    }

    return tag;
  }

  private renderDropdown(): void {
    if (!this.dropdownElement) return;
    this.dropdownElement.innerHTML = "";

    // 添加下拉菜单头部（如果有）
    if (this.selectProps.remote && this.searchQuery) {
      const header = this.createElement("div", {
        class: "ew-select__dropdown-header",
      });
      header.textContent = `搜索: ${this.searchQuery}`;
      this.dropdownElement.appendChild(header);
    }

    // 创建下拉菜单主体
    const body = this.createElement("div", {
      class: "ew-select__dropdown-body",
    });
    const list = this.createElement("ul", {
      class: "ew-select__dropdown-list",
    });

    if (this.loading) {
      const loadingItem = this.createElement("div", {
        class: "ew-select__loading",
      });
      loadingItem.textContent = this.selectProps.loadingText || "加载中...";
      list.appendChild(loadingItem);
    } else {
      const hasChildren = this.children.length > 0;

      // 可创建选项：搜索关键字没有完全匹配项时展示创建项
      const query = this.searchQuery.trim();
      const canCreate =
        this.selectProps.allowCreate &&
        this.selectProps.filterable &&
        query.length > 0 &&
        !this.options.some((option) => option.label === query);

      if (this.filteredOptions.length === 0) {
        if (!canCreate) {
          const emptyItem = this.createElement("div", {
            class: "ew-select__empty",
          });
          emptyItem.textContent = this.searchQuery
            ? this.selectProps.noMatchText || "无匹配数据"
            : this.selectProps.noDataText || "暂无数据";
          list.appendChild(emptyItem);
        }
      } else if (hasChildren) {
        // 渲染分组选项
        this.renderGroupedOptions(list);
        // 追加通过 allow-create 创建但不在子元素中的选项
        this.options
          .filter(
            (option) => option.created && this.isOptionVisible(option)
          )
          .forEach((option) => {
            list.appendChild(this.createOptionElement(option));
          });
      } else {
        // 通过 setOptions / 远程搜索设置的选项直接渲染
        this.filteredOptions.forEach((option) => {
          list.appendChild(this.createOptionElement(option));
        });
      }

      if (canCreate) {
        list.appendChild(this.createCreateOptionElement(query));
      }
    }

    body.appendChild(list);
    this.dropdownElement.appendChild(body);

    if (this.selectProps.defaultFirstOption) {
      const firstOption = list.querySelector<HTMLElement>(
        ".ew-select__option:not(.ew-select__option--disabled)"
      );
      firstOption?.classList.add("ew-select__option--highlighted");
    }

    // 添加下拉菜单底部（如果有）
    if (this.selectProps.multiple && this.selectedValues.length > 0) {
      const footer = this.createElement("div", {
        class: "ew-select__dropdown-footer",
      });
      footer.textContent = `已选择 ${this.selectedValues.length} 项`;
      this.dropdownElement.appendChild(footer);
    }

    // 内容变化会影响下拉高度，需要重新计算位置
    if (this.isOpen) {
      this.updateDropdownPosition();
    }
  }

  private renderGroupedOptions(list: HTMLElement): void {
    // 获取所有子元素
    const children = Array.from(this.children);
    const groups: HTMLElement[] = [];
    const standaloneOptions: HTMLElement[] = [];

    // 分离分组和独立选项
    children.forEach((child) => {
      if (child.tagName.toLowerCase() === "ew-select-option-group") {
        groups.push(child as HTMLElement);
      } else if (child.tagName.toLowerCase() === "ew-select-option") {
        standaloneOptions.push(child as HTMLElement);
      }
    });

    // 渲染独立选项
    standaloneOptions.forEach((optionElement) => {
      if (optionElement instanceof HTMLElement) {
        const value = optionElement.getAttribute("value");
        const label =
          optionElement.getAttribute("label") ||
          optionElement.textContent ||
          "";
        const disabled = optionElement.hasAttribute("disabled");

        if (value !== null) {
          const optionData = {
            value: value,
            label: label,
            disabled: disabled,
          };

          if (this.isOptionVisible(optionData)) {
            const optionEl = this.createOptionElement(optionData);
            list.appendChild(optionEl);
          }
        }
      }
    });

    // 渲染分组选项
    groups.forEach((groupElement) => {
      if (groupElement instanceof HTMLElement) {
        const disabled = groupElement.hasAttribute("disabled");
        if (!disabled) {
          const label = groupElement.getAttribute("label") || "";
          const groupOptions: any[] = [];

          // 获取分组内的选项
          const groupOptionElements =
            groupElement.querySelectorAll("ew-select-option");
          groupOptionElements.forEach((optionElement) => {
            if (optionElement instanceof HTMLElement) {
              const value = optionElement.getAttribute("value");
              const optionLabel =
                optionElement.getAttribute("label") ||
                optionElement.textContent ||
                "";
              const optionDisabled = optionElement.hasAttribute("disabled");

              if (value !== null) {
                groupOptions.push({
                  value: value,
                  label: optionLabel,
                  disabled: optionDisabled,
                });
              }
            }
          });

          const visibleGroupOptions = groupOptions.filter((option) =>
            this.isOptionVisible(option)
          );
          if (visibleGroupOptions.length === 0) return;

          const groupData = {
            label: label,
            disabled: disabled,
            options: visibleGroupOptions,
          };

          const groupEl = this.createGroupElement(groupData);
          list.appendChild(groupEl);
        }
      }
    });
  }

  private createGroupElement(groupData: any): HTMLElement {
    const groupContainer = this.createElement("li", {
      class: "ew-select__option-group",
    });

    // 创建分组头部
    const groupHeader = this.createElement("div", {
      class: "ew-select__option-group-header",
    });
    groupHeader.textContent = groupData.label;
    groupContainer.appendChild(groupHeader);

    // 创建分组主体
    const groupBody = this.createElement("ul", {
      class: "ew-select__option-group-body",
    });

    // 渲染分组内的选项
    groupData.options.forEach((option: any) => {
      if (this.isOptionVisible(option)) {
        const optionEl = this.createOptionElement(option);
        groupBody.appendChild(optionEl);
      }
    });

    groupContainer.appendChild(groupBody);
    return groupContainer;
  }

  private isOptionVisible(option: any): boolean {
    // 如果没有搜索查询，所有选项都可见
    if (!this.searchQuery) {
      return true;
    }

    // 检查选项是否在过滤结果中
    return this.filteredOptions.some(
      (filteredOption) =>
        filteredOption.value === option.value &&
        filteredOption.label === option.label
    );
  }

  private createOptionElement(
    option: SelectOption & { slotContent?: string }
  ): HTMLElement {
    const li = this.createElement("li", { class: "ew-select__option" });
    li.dataset.value = String(option.value);

    if (option.disabled) {
      li.classList.add("ew-select__option--disabled");
    }

    const isSelected = this.selectedValues.includes(option.value);
    if (isSelected) {
      li.classList.add("ew-select__option--selected");
    }

    // 多选模式使用 checkbox
    if (this.selectProps.multiple) {
      const checkbox = document.createElement("ew-checkbox");
      checkbox.setAttribute("model-value", isSelected ? "true" : "false");
      if (option.disabled) {
        checkbox.setAttribute("disabled", "true");
      }
      checkbox.addEventListener("change", (event) => {
        // 阻止事件冒泡，避免触发全局点击事件关闭下拉菜单
        event.stopPropagation();
        if (option.disabled) return;
        const checked = Boolean((event as CustomEvent).detail);
        const selected = this.selectedValues.includes(option.value);
        if (checked !== selected) {
          this.toggleValue(option.value);
        }
        // 同步当前选项的选中态与复选框状态（包括达到 multiple-limit 时的回退）
        this.syncDropdownSelections();
        if (this.selectProps.filterable && this.selectProps.multiple) {
          this.inputElement?.focus();
        }
      });
      li.appendChild(checkbox);
    } else {
      // 单选模式使用选中图标
      if (this.selectedValues.includes(option.value)) {
        const check = this.createElement("span", {
          class: "ew-select__option-check",
        });
        check.innerHTML = "✓";
        li.appendChild(check);
      }
    }

    const label = this.createElement("span", {
      class: "ew-select__option-label",
    });

    // 如果有插槽内容，使用插槽内容；否则使用 label
    if (option.slotContent) {
      label.innerHTML = option.slotContent;
    } else {
      label.textContent = option.label;
    }

    li.appendChild(label);

    // 为整个选项元素添加点击事件
    if (!option.disabled) {
      li.addEventListener("click", (event) => {
        if ((event.target as HTMLElement).closest("ew-checkbox")) {
          return;
        }
        this.handleOptionClick(option, event);
      });
    }

    return li;
  }

  private createCreateOptionElement(label: string): HTMLElement {
    const li = this.createElement("li", {
      class: "ew-select__option ew-select__option--create",
    });
    const labelEl = this.createElement("span", {
      class: "ew-select__option-label",
    });
    labelEl.textContent = `新建 “${label}”`;
    li.appendChild(labelEl);
    li.addEventListener("click", (event) => {
      event.stopPropagation();
      this.createNewOption(label);
    });
    return li;
  }

  private handleWrapperClick(event: Event): void {
    if (this.selectProps.disabled) return;

    event.stopPropagation();
    if (this.selectProps.filterable && event.target === this.inputElement) {
      if (!this.isOpen) {
        this.openDropdown();
      }
      return;
    }
    this.toggleDropdown();
  }

  private handleOptionClick(option: SelectOption, _event: Event): void {
    if (option.disabled) return;

    if (this.selectProps.multiple) {
      this.toggleValue(option.value);
      if (this.selectProps.filterable) {
        this.inputElement?.focus();
      }
    } else {
      this.setValue(option.value);
      this.closeDropdown();
    }
  }

  private handleSearchInput(event: Event): void {
    const target = event.target as HTMLInputElement;
    this.searchQuery = target.value;
    const remoteMethod = this.selectProps.remoteMethod || this.remoteMethod;

    if (this.selectProps.remote && remoteMethod) {
      // 远程搜索模式
      this.loading = true;
      if (!this.isOpen) {
        this.openDropdown();
      } else {
        this.renderDropdown();
      }
      remoteMethod(this.searchQuery);
    } else {
      // 本地过滤模式
      this.filterOptions();
      if (!this.isOpen) {
        this.openDropdown();
      } else {
        this.renderDropdown();
      }
    }
  }

  private handleKeydown(event: KeyboardEvent): void {
    switch (event.key) {
      case "Enter": {
        event.preventDefault();
        const highlighted =
          this.dropdownElement?.querySelector<HTMLElement>(
            ".ew-select__option--highlighted"
          );
        if (highlighted?.classList.contains("ew-select__option--create")) {
          if (this.searchQuery.trim()) {
            this.createNewOption(this.searchQuery.trim());
          }
          break;
        }
        if (highlighted?.dataset.value !== undefined) {
          const option = this.options.find(
            (opt) => String(opt.value) === highlighted.dataset.value
          );
          if (option && !option.disabled) {
            this.handleOptionClick(option, event);
          }
          break;
        }
        const firstOption = this.filteredOptions.find(
          (option) => !option.disabled
        );
        if (firstOption) {
          this.handleOptionClick(firstOption, event);
        } else if (this.selectProps.allowCreate && this.searchQuery.trim()) {
          // 允许创建新选项
          this.createNewOption(this.searchQuery.trim());
        }
        break;
      }
      case "Escape":
        event.preventDefault();
        this.closeDropdown();
        break;
      case "ArrowDown":
        event.preventDefault();
        if (!this.isOpen) {
          this.openDropdown();
        }
        this.navigateOptions(1);
        break;
      case "ArrowUp":
        event.preventDefault();
        if (!this.isOpen) {
          this.openDropdown();
        }
        this.navigateOptions(-1);
        break;
      case "Backspace":
        if (
          this.selectProps.multiple &&
          this.selectProps.filterable &&
          this.searchQuery === "" &&
          this.selectedValues.length > 0
        ) {
          event.preventDefault();
          this.removeValue(
            this.selectedValues[this.selectedValues.length - 1]
          );
        }
        break;
      case "Tab":
        event.preventDefault();
        this.closeDropdown();
        break;
    }
  }

  private createNewOption(label: string): void {
    const existing = this.options.find((option) => option.label === label);
    const newOption: SelectOption = existing || {
      value: label,
      label: label,
      created: true,
    };

    if (!existing) {
      this.options.push(newOption);
    }

    if (this.selectProps.multiple) {
      this.toggleValue(newOption.value);
    } else {
      this.setValue(newOption.value);
      this.closeDropdown();
    }

    this.searchQuery = "";
    if (this.inputElement) {
      this.inputElement.value = "";
    }
    this.filterOptions();

    if (!existing) {
      // 触发创建事件
      this.dispatchCustomEvent("create", newOption);
    }

    if (this.isOpen) {
      this.renderDropdown();
    }
    if (this.selectProps.multiple && this.selectProps.filterable) {
      this.inputElement?.focus();
    }
  }

  private navigateOptions(direction: number): void {
    // 获取所有可点击的选项元素
    const optionElements = this.dropdownElement?.querySelectorAll(
      ".ew-select__option:not(.ew-select__option--disabled)"
    ) as NodeListOf<HTMLElement>;
    if (!optionElements || optionElements.length === 0) return;

    // 找到当前高亮的选项
    let currentIndex = -1;
    for (let i = 0; i < optionElements.length; i++) {
      if (
        optionElements[i].classList.contains("ew-select__option--highlighted")
      ) {
        currentIndex = i;
        break;
      }
    }

    // 计算下一个索引
    let nextIndex = currentIndex + direction;
    if (nextIndex < 0) nextIndex = optionElements.length - 1;
    if (nextIndex >= optionElements.length) nextIndex = 0;

    // 移除之前的高亮
    optionElements.forEach((el) =>
      el.classList.remove("ew-select__option--highlighted")
    );

    // 添加新的高亮
    if (optionElements[nextIndex]) {
      optionElements[nextIndex].classList.add("ew-select__option--highlighted");

      // 滚动到可见区域
      optionElements[nextIndex].scrollIntoView?.({
        block: "nearest",
        behavior: "smooth",
      });
    }
  }

  private handleFocus(event: Event): void {
    this.dispatchCustomEvent("focus", event);
    if (this.selectProps.filterable && !this.selectProps.disabled) {
      if (!this.isOpen) {
        this.openDropdown();
      }
      if (!this.selectProps.multiple && this.inputElement) {
        const input = this.inputElement;
        setTimeout(() => {
          if (this.inputElement === input) {
            input.select();
          }
        }, 0);
      }
    }
  }

  private handleBlur(event: Event): void {
    this.dispatchCustomEvent("blur", event);
    if (this.selectProps.filterable && !this.selectProps.multiple) {
      setTimeout(() => {
        if (!this.isOpen) {
          this.resetSingleSearch();
        }
      }, 0);
    }
  }

  private handleClear(event: Event): void {
    event.stopPropagation();
    this.clearValue();
  }

  private toggleDropdown(): void {
    if (this.isOpen) {
      this.closeDropdown();
    } else {
      this.openDropdown();
    }
  }

  /** 计算下拉面板位置，宽度与触发元素一致 */
  private updateDropdownPosition(): void {
    if (!this.isOpen || !this.dropdownElement || !this.wrapperElement) return;

    const triggerRect = this.wrapperElement.getBoundingClientRect();

    this.dropdownElement.style.width = `${Math.round(triggerRect.width)}px`;

    const popperRect = this.dropdownElement.getBoundingClientRect();
    const result = computePosition({
      anchor: triggerRect,
      popper: {
        width: popperRect.width || triggerRect.width,
        height: popperRect.height
      },
      placement: this.selectProps.placement || "bottom",
      offset: 4
    });

    applyPosition(this.dropdownElement, result);
  }

  /**
   * 监听下拉面板尺寸变化（如多选底部统计、筛选结果变化）
   * 尺寸变化后重新计算位置，避免向上弹出时覆盖触发元素
   */
  private observeDropdownResize(): void {
    if (typeof ResizeObserver === "undefined" || !this.dropdownElement) return;

    if (!this.dropdownResizeObserver) {
      this.dropdownResizeObserver = new ResizeObserver(() => {
        if (this.isOpen) {
          this.updateDropdownPosition();
        }
      });
    }

    this.dropdownResizeObserver.disconnect();
    this.dropdownResizeObserver.observe(this.dropdownElement);
  }

  private openDropdown(): void {
    if (this.selectProps.disabled) return;
    this.isOpen = true;
    if (this.wrapperElement) {
      this.wrapperElement.classList.add("ew-select__wrapper--focused");
    }
    if (this.dropdownElement) {
      // 先渲染内容并完成定位（renderDropdown 内部会在展开时重新定位），
      // 再切换可见状态：否则首帧会以 top: 0 / left: 0 的位置参与过渡，
      // 看起来像是从左上角忽然出现
      this.renderDropdown();
      this.dropdownElement.classList.add("ew-select__dropdown--visible");
      this.observeDropdownResize();
    }
    if (this.suffixElement) {
      this.suffixElement.innerHTML = ArrowIcon({
        size: "16px",
        direction: "up",
      });
    }

    if (this.selectProps.filterable && this.inputElement) {
      this.inputElement.focus();
    }

    this.dispatchCustomEvent("visible-change", true);
  }

  private closeDropdown(): void {
    this.isOpen = false;
    this.dropdownResizeObserver?.disconnect();
    if (this.wrapperElement) {
      this.wrapperElement.classList.remove("ew-select__wrapper--focused");
    }
    if (this.dropdownElement) {
      this.dropdownElement.classList.remove("ew-select__dropdown--visible");
    }
    if (this.suffixElement) {
      this.suffixElement.innerHTML = ArrowIcon({
        size: "16px",
        direction: "down",
      });
    }
    this.resetSingleSearch();
    if (
      this.selectProps.multiple &&
      this.selectProps.filterable &&
      this.searchQuery
    ) {
      this.searchQuery = "";
      if (this.inputElement) {
        this.inputElement.value = "";
      }
      this.filterOptions();
    }

    this.dispatchCustomEvent("visible-change", false);
  }

  private toggleValue(value: string | number): void {
    const index = this.selectedValues.indexOf(value);
    if (index > -1) {
      // 如果已选中，则取消选中
      this.selectedValues.splice(index, 1);
    } else {
      // 如果未选中，则添加选中
      if (
        this.selectProps.multipleLimit &&
        this.selectedValues.length >= this.selectProps.multipleLimit
      ) {
        return;
      }
      this.selectedValues.push(value);
    }
    this.updateModelValue();
    this.updateDisplay();

    if (
      this.selectProps.multiple &&
      this.selectProps.filterable &&
      !this.selectProps.reserveKeyword
    ) {
      this.searchQuery = "";
      if (this.inputElement) {
        this.inputElement.value = "";
      }
      this.filterOptions();
      if (this.isOpen) {
        this.renderDropdown();
      }
    }
  }

  private removeValue(value: string | number): void {
    const index = this.selectedValues.indexOf(value);
    if (index > -1) {
      this.selectedValues.splice(index, 1);
      this.updateModelValue();
      this.updateDisplay();

      // 触发移除标签事件
      this.dispatchCustomEvent("remove-tag", value);
    }
  }

  private clearValue(): void {
    this.selectedValues = [];
    this.searchQuery = "";
    this.updateModelValue();
    this.render();

    // 触发清除事件
    this.dispatchCustomEvent("clear");

    // 清除后自动聚焦
    if (this.inputElement) {
      this.inputElement.focus();
    }
  }

  private updateModelValue(): void {
    const value = this.selectProps.multiple
      ? this.selectedValues
      : this.selectedValues[0] || "";
    this.dispatchCustomEvent("update:modelValue", value);
    this.dispatchCustomEvent("change", value);
  }

  private updateDisplay(): void {
    // 只更新标签与下拉选项选中态，不重新渲染整个组件
    if (this.selectProps.multiple) {
      this.updateTags();
      this.syncDropdownSelections();
    }
  }

  private syncDropdownSelections(): void {
    const optionElements =
      this.dropdownElement?.querySelectorAll<HTMLElement>(".ew-select__option");
    if (!optionElements) {
      return;
    }

    optionElements.forEach((optionElement) => {
      const value = optionElement.dataset.value;
      if (value === undefined) return;
      const option = this.options.find((opt) => String(opt.value) === value);
      const selected = option
        ? this.selectedValues.includes(option.value)
        : false;
      optionElement.classList.toggle("ew-select__option--selected", selected);
      const checkbox = optionElement.querySelector("ew-checkbox");
      if (checkbox) {
        checkbox.setAttribute("model-value", selected ? "true" : "false");
      }
    });
  }

  private updateTags(): void {
    if (!this.wrapperElement) {
      return;
    }

    const tagsContainer = this.wrapperElement.querySelector(".ew-select__tags");
    if (!tagsContainer) {
      return;
    }

    const inputElement = tagsContainer.querySelector(
      ".ew-select__input"
    ) as HTMLInputElement | null;
    const appendTag = (tag: HTMLElement) => {
      if (inputElement) {
        tagsContainer.insertBefore(tag, inputElement);
      } else {
        tagsContainer.appendChild(tag);
      }
    };

    // 清除现有标签（包含折叠标签），再按当前选中值重建
    tagsContainer.querySelectorAll(".ew-select__tag").forEach((tag) => {
      tag.remove();
    });

    const maxCollapseTags = this.selectProps.maxCollapseTags || 1;
    if (
      this.selectProps.collapseTags &&
      this.selectedValues.length > maxCollapseTags
    ) {
      for (let i = 0; i < maxCollapseTags; i++) {
        const value = this.selectedValues[i];
        const option = this.options.find((opt) => opt.value === value);
        if (option) {
          appendTag(this.createTag(option, i));
        }
      }

      const collapseTag = this.createElement("span", {
        class: "ew-select__tag ew-select__tag--collapse",
      });
      const collapseLabel = this.createElement("span", {
        class: "ew-select__tag-label",
      });
      collapseLabel.textContent = `+${this.selectedValues.length - maxCollapseTags}`;
      collapseTag.appendChild(collapseLabel);

      if (this.selectProps.collapseTagsTooltip) {
        const hiddenLabels = this.selectedValues
          .slice(maxCollapseTags)
          .map(
            (value) => this.options.find((opt) => opt.value === value)?.label
          )
          .filter(Boolean)
          .join(", ");
        collapseTag.title = hiddenLabels;
      }

      appendTag(collapseTag);
    } else {
      this.selectedValues.forEach((value, index) => {
        const option = this.options.find((opt) => opt.value === value);
        if (option) {
          appendTag(this.createTag(option, index));
        }
      });
    }

    if (inputElement) {
      inputElement.placeholder =
        this.selectedValues.length === 0
          ? this.selectProps.placeholder || ""
          : "";
    }
  }

  private resetSingleSearch(): void {
    if (this.selectProps.filterable && !this.selectProps.multiple) {
      this.searchQuery = "";
      this.filterOptions();
      if (this.inputElement) {
        this.inputElement.value = this.getDisplayValue();
      }
    }
  }

  private filterOptions(): void {
    const query = this.searchQuery.trim().toLowerCase();
    if (!query) {
      this.filteredOptions = [...this.options];
      return;
    }

    this.filteredOptions = this.options.filter((option) =>
      option.label.toLowerCase().includes(query)
    );
  }

  private updateOptionsFromChildren(): void {
    this.options = [];

    // 处理直接的 option 子元素
    const optionElements = this.querySelectorAll("ew-select-option");
    optionElements.forEach((optionElement) => {
      if (optionElement instanceof HTMLElement) {
        // 直接获取属性值，而不是调用方法
        const value = optionElement.getAttribute("value");
        const label =
          optionElement.getAttribute("label") ||
          optionElement.textContent ||
          "";
        const disabled = optionElement.hasAttribute("disabled");

        if (value !== null) {
          this.options.push({
            value: value,
            label: label,
            disabled: disabled,
          });
        }
      }
    });

    // 处理 option-group 子元素
    const groupElements = this.querySelectorAll("ew-select-option-group");
    groupElements.forEach((groupElement) => {
      if (groupElement instanceof HTMLElement) {
        const disabled = groupElement.hasAttribute("disabled");
        if (!disabled) {
          // 获取分组内的选项
          const groupOptions =
            groupElement.querySelectorAll("ew-select-option");
          groupOptions.forEach((optionElement) => {
            if (optionElement instanceof HTMLElement) {
              const value = optionElement.getAttribute("value");
              const label =
                optionElement.getAttribute("label") ||
                optionElement.textContent ||
                "";
              const optionDisabled = optionElement.hasAttribute("disabled");

              if (value !== null) {
                this.options.push({
                  value: value,
                  label: label,
                  disabled: optionDisabled,
                });
              }
            }
          });
        }
      }
    });

    this.filterOptions();
  }

  private handleViewportChange = (): void => {
    if (this.isOpen) {
      this.updateDropdownPosition();
    }
  };

  connectedCallback(): void {
    super.connectedCallback();

    // 全局事件只绑定一次，避免每次渲染重复注册
    document.addEventListener("click", this.handleGlobalClick);
    document.addEventListener("keydown", this.handleGlobalKeydown);
    window.addEventListener("scroll", this.handleViewportChange, true);
    window.addEventListener("resize", this.handleViewportChange);
  }

  disconnectedCallback(): void {
    document.removeEventListener("click", this.handleGlobalClick);
    document.removeEventListener("keydown", this.handleGlobalKeydown);
    window.removeEventListener("scroll", this.handleViewportChange, true);
    window.removeEventListener("resize", this.handleViewportChange);
    this.dropdownResizeObserver?.disconnect();
    this.dropdownResizeObserver = null;
  }

  private handleGlobalClick = (event: Event): void => {
    // 检查点击的目标是否在shadow DOM内
    if (this.shadow.contains(event.target as Node)) {
      return;
    }

    // 检查点击的目标是否是checkbox或其子元素
    const target = event.target as HTMLElement;
    if (target.closest("ew-checkbox")) {
      return;
    }

    // 检查点击的目标是否在select组件内
    if (this.contains(target)) {
      return;
    }

    this.closeDropdown();
  };

  private handleGlobalKeydown = (event: KeyboardEvent): void => {
    if (event.key === "Escape" && this.isOpen) {
      this.closeDropdown();
    }
  };

  // 公共方法
  public addOption(option: SelectOption): void {
    this.options.push(option);
    this.filterOptions();
    this.render();
  }

  public removeOption(value: string | number): void {
    const index = this.options.findIndex((opt) => opt.value === value);
    if (index > -1) {
      this.options.splice(index, 1);
      this.filterOptions();
      this.render();
    }
  }

  public setOptions(options: SelectOption[]): void {
    this.options = options;
    this.filterOptions();
    this.render();
    // 如果有多选值，更新标签显示
    if (this.selectProps.multiple && this.selectedValues.length > 0) {
      this.updateDisplay();
    }
  }

  public getValue(): string | number | (string | number)[] {
    return this.selectProps.multiple
      ? this.selectedValues
      : this.selectedValues[0] || "";
  }

  public setValue(value: string | number | (string | number)[]): void {
    if (this.selectProps.multiple) {
      const values = Array.isArray(value)
        ? (value as (string | number)[])
        : value
        ? [value as string | number]
        : [];
      // 过滤掉禁用的选项
      const validValues = values.filter((v) => {
        const option = this.options.find((opt) => opt.value === v);
        return !option || !option.disabled;
      });
      // 应用多选限制
      if (
        this.selectProps.multipleLimit &&
        validValues.length > this.selectProps.multipleLimit
      ) {
        this.selectedValues = validValues.slice(
          0,
          this.selectProps.multipleLimit
        );
      } else {
        this.selectedValues = validValues;
      }
    } else {
      // 检查选项是否被禁用
      const option = this.options.find((opt) => opt.value === value);
      if (option && option.disabled) {
        // 如果选项被禁用，不改变当前选择
        return;
      } else {
        this.selectedValues = value ? [value as string | number] : [];
      }
    }
    if (!this.selectProps.multiple) {
      this.searchQuery = "";
      this.filterOptions();
    }
    this.updateModelValue();
    if (this.selectProps.multiple) {
      this.updateDisplay();
      if (this.isOpen) {
        this.renderDropdown();
      }
    } else {
      this.render();
    }
  }

  public clear(): void {
    this.clearValue();
  }

  public focus(): void {
    if (this.inputElement) {
      this.inputElement.focus();
    }
  }

  public blur(): void {
    if (this.inputElement) {
      this.inputElement.blur();
    }
  }

  // 远程搜索相关方法
  public setRemoteLoading(loading: boolean): void {
    this.loading = loading;
    this.renderDropdown();
  }

  public setRemoteOptions(options: SelectOption[]): void {
    this.options = options;
    this.filteredOptions = options;
    this.loading = false;
    this.renderDropdown();
  }

  static get observedAttributes(): string[] {
    return [
      "model-value",
      "value",
      "multiple",
      "disabled",
      "clearable",
      "filterable",
      "loading",
      "placeholder",
      "size",
      "no-data-text",
      "loading-text",
      "no-match-text",
      "multiple-limit",
      "collapse-tags",
      "collapse-tags-tooltip",
      "max-collapse-tags",
      "allow-create",
      "remote",
      "reserve-keyword",
      "default-first-option",
      "teleported",
      "persistent-placeholder",
      "placement",
      "tag-type",
    ];
  }
}

// 注册组件
customElements.define("ew-select", EwSelect);
