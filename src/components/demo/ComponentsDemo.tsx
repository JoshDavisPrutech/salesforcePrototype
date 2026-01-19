import { useState } from 'react'
import {
  // Existing components
  Button,
  Icon,
  Input,
  Card,
  Badge,
  Pill,
  Avatar,
  Modal,
  // Form Controls
  Checkbox,
  CheckboxButton,
  CheckboxToggle,
  RadioGroup,
  Select,
  Textarea,
  Slider,
  Combobox,
  Datepicker,
  Timepicker,
  DatetimePicker,
  DualListbox,
  // Display Components
  Spinner,
  ProgressBar,
  ProgressRing,
  ProgressIndicator,
  Breadcrumbs,
  Prompt,
  Tooltip,
  Toast,
  ToastContainer,
  DynamicIcon,
  // Button Variants
  ButtonGroup,
  ButtonIcon,
  // Navigation
  Menu,
  Tabs,
  ScopedTabs,
  VerticalNavigation,
  Accordion,
  Tree,
  // Complex Components
  Carousel,
  FileSelector,
  ColorPicker,
  TreeGrid,
  // Placeholders
  Map,
  RichTextEditor,
} from '../primitives'

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="slds-m-bottom_large">
      <h2 className="slds-text-heading_medium slds-m-bottom_small">{title}</h2>
      <div className="slds-box slds-theme_default">{children}</div>
    </div>
  )
}

function SubSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="slds-m-bottom_medium">
      <h3 className="slds-text-title_caps slds-m-bottom_x-small">{title}</h3>
      {children}
    </div>
  )
}

export function ComponentsDemo() {
  // State for interactive components
  const [modalOpen, setModalOpen] = useState(false)
  const [promptOpen, setPromptOpen] = useState(false)
  const [showToast, setShowToast] = useState(false)
  const [checkboxValue, setCheckboxValue] = useState(false)
  const [toggleValue, setToggleValue] = useState(true)
  const [radioValue, setRadioValue] = useState('option1')
  const [selectValue, setSelectValue] = useState('')
  const [sliderValue, setSliderValue] = useState(50)
  const [comboboxValue, setComboboxValue] = useState('')
  const [dateValue, setDateValue] = useState<Date | undefined>()
  const [timeValue, setTimeValue] = useState<string | undefined>()
  const [datetimeValue, setDatetimeValue] = useState<Date | undefined>()
  const [dualListValue, setDualListValue] = useState<string[]>(['opt2'])
  const [colorValue, setColorValue] = useState('#1b96ff')

  return (
    <div className="slds-p-around_large" style={{ maxWidth: '1200px', margin: '0 auto' }}>
      <div className="slds-page-header slds-m-bottom_large">
        <div className="slds-page-header__row">
          <div className="slds-page-header__col-title">
            <div className="slds-media">
              <div className="slds-media__figure">
                <Icon name="standard:all" size="large" />
              </div>
              <div className="slds-media__body">
                <div className="slds-page-header__name">
                  <div className="slds-page-header__name-title">
                    <h1>
                      <span className="slds-page-header__title slds-truncate">SLDS Components</span>
                    </h1>
                  </div>
                </div>
                <p className="slds-page-header__name-meta">All available primitive components</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Existing Components */}
      <Section title="Existing Components">
        <SubSection title="Button">
          <div className="slds-grid slds-grid_pull-padded slds-wrap">
            <div className="slds-p-horizontal_small slds-m-bottom_x-small">
              <Button variant="neutral">Neutral</Button>
            </div>
            <div className="slds-p-horizontal_small slds-m-bottom_x-small">
              <Button variant="brand">Brand</Button>
            </div>
            <div className="slds-p-horizontal_small slds-m-bottom_x-small">
              <Button variant="outline-brand">Outline Brand</Button>
            </div>
            <div className="slds-p-horizontal_small slds-m-bottom_x-small">
              <Button variant="destructive">Destructive</Button>
            </div>
            <div className="slds-p-horizontal_small slds-m-bottom_x-small">
              <Button variant="success">Success</Button>
            </div>
            <div className="slds-p-horizontal_small slds-m-bottom_x-small">
              <Button variant="brand" isLoading>Loading</Button>
            </div>
          </div>
        </SubSection>

        <SubSection title="Icon">
          <div className="slds-grid slds-grid_pull-padded slds-wrap slds-grid_vertical-align-center">
            <div className="slds-p-horizontal_small"><Icon name="utility:settings" size="x-small" /></div>
            <div className="slds-p-horizontal_small"><Icon name="utility:settings" size="small" /></div>
            <div className="slds-p-horizontal_small"><Icon name="utility:settings" size="medium" /></div>
            <div className="slds-p-horizontal_small"><Icon name="standard:account" size="medium" /></div>
            <div className="slds-p-horizontal_small"><Icon name="standard:contact" size="medium" /></div>
            <div className="slds-p-horizontal_small"><Icon name="standard:opportunity" size="medium" /></div>
          </div>
        </SubSection>

        <SubSection title="Badge & Pill">
          <div className="slds-grid slds-grid_pull-padded slds-wrap slds-grid_vertical-align-center">
            <div className="slds-p-horizontal_small"><Badge>Default</Badge></div>
            <div className="slds-p-horizontal_small"><Badge variant="success">Success</Badge></div>
            <div className="slds-p-horizontal_small"><Badge variant="warning">Warning</Badge></div>
            <div className="slds-p-horizontal_small"><Badge variant="error">Error</Badge></div>
            <div className="slds-p-horizontal_small"><Pill label="Pill Example" onRemove={() => {}} /></div>
          </div>
        </SubSection>

        <SubSection title="Avatar">
          <div className="slds-grid slds-grid_pull-padded slds-wrap slds-grid_vertical-align-center">
            <div className="slds-p-horizontal_small"><Avatar initials="JD" size="x-small" /></div>
            <div className="slds-p-horizontal_small"><Avatar initials="JD" size="small" /></div>
            <div className="slds-p-horizontal_small"><Avatar initials="JD" size="medium" /></div>
            <div className="slds-p-horizontal_small"><Avatar initials="JD" size="large" /></div>
          </div>
        </SubSection>

        <SubSection title="Input">
          <div style={{ maxWidth: '400px' }}>
            <Input label="Account Name" placeholder="Enter account name" required />
          </div>
        </SubSection>

        <SubSection title="Card">
          <Card title="Card Title" icon="standard:account" footer={<Button variant="neutral">View All</Button>}>
            <p>Card content goes here. This is an example of the Card component.</p>
          </Card>
        </SubSection>

        <SubSection title="Modal">
          <Button variant="neutral" onClick={() => setModalOpen(true)}>Open Modal</Button>
          <Modal
            isOpen={modalOpen}
            onClose={() => setModalOpen(false)}
            title="Example Modal"
            footer={
              <>
                <Button variant="neutral" onClick={() => setModalOpen(false)}>Cancel</Button>
                <Button variant="brand" onClick={() => setModalOpen(false)}>Save</Button>
              </>
            }
          >
            <p>This is the modal content. You can put any content here.</p>
          </Modal>
        </SubSection>
      </Section>

      {/* Form Controls */}
      <Section title="Form Controls">
        <div className="slds-grid slds-wrap">
          <div className="slds-col slds-size_1-of-1 slds-medium-size_1-of-2 slds-p-right_medium">
            <SubSection title="Checkbox">
              <Checkbox
                label="Subscribe to newsletter"
                checked={checkboxValue}
                onChange={(e) => setCheckboxValue(e.target.checked)}
              />
            </SubSection>

            <SubSection title="Checkbox Toggle">
              <CheckboxToggle
                label="Enable notifications"
                checked={toggleValue}
                onChange={(e) => setToggleValue(e.target.checked)}
              />
            </SubSection>

            <SubSection title="Checkbox Button">
              <CheckboxButton label="Add item" />
            </SubSection>

            <SubSection title="Radio Group">
              <RadioGroup
                label="Select an option"
                options={[
                  { label: 'Option 1', value: 'option1' },
                  { label: 'Option 2', value: 'option2' },
                  { label: 'Option 3', value: 'option3' },
                ]}
                value={radioValue}
                onChange={setRadioValue}
              />
            </SubSection>

            <SubSection title="Select">
              <Select
                label="Industry"
                placeholder="Select industry..."
                options={[
                  { label: 'Technology', value: 'tech' },
                  { label: 'Healthcare', value: 'health' },
                  { label: 'Finance', value: 'finance' },
                  { label: 'Manufacturing', value: 'manufacturing' },
                ]}
                value={selectValue}
                onChange={(e) => setSelectValue(e.target.value)}
              />
            </SubSection>

            <SubSection title="Textarea">
              <Textarea label="Description" placeholder="Enter description..." rows={3} />
            </SubSection>
          </div>

          <div className="slds-col slds-size_1-of-1 slds-medium-size_1-of-2">
            <SubSection title="Slider">
              <Slider
                label="Volume"
                min={0}
                max={100}
                value={sliderValue}
                onChange={(e) => setSliderValue(Number(e.target.value))}
              />
            </SubSection>

            <SubSection title="Combobox">
              <Combobox
                label="Account"
                placeholder="Search accounts..."
                options={[
                  { id: '1', label: 'Acme Corporation', value: 'acme' },
                  { id: '2', label: 'Global Industries', value: 'global' },
                  { id: '3', label: 'Tech Solutions', value: 'tech' },
                ]}
                value={comboboxValue}
                onChange={setComboboxValue}
              />
            </SubSection>

            <SubSection title="Datepicker">
              <Datepicker
                label="Start Date"
                value={dateValue}
                onChange={setDateValue}
              />
            </SubSection>

            <SubSection title="Timepicker">
              <Timepicker
                label="Meeting Time"
                value={timeValue}
                onChange={setTimeValue}
              />
            </SubSection>

            <SubSection title="Datetime Picker">
              <DatetimePicker
                label="Event Date & Time"
                value={datetimeValue}
                onChange={setDatetimeValue}
              />
            </SubSection>

            <SubSection title="Color Picker">
              <ColorPicker
                label="Brand Color"
                value={colorValue}
                onChange={setColorValue}
              />
            </SubSection>
          </div>
        </div>

        <SubSection title="Dual Listbox">
          <DualListbox
            label="Select Features"
            sourceLabel="Available Features"
            selectedLabel="Selected Features"
            options={[
              { label: 'Feature A', value: 'opt1' },
              { label: 'Feature B', value: 'opt2' },
              { label: 'Feature C', value: 'opt3' },
              { label: 'Feature D', value: 'opt4' },
              { label: 'Feature E', value: 'opt5' },
            ]}
            value={dualListValue}
            onChange={setDualListValue}
          />
        </SubSection>

        <SubSection title="File Selector">
          <FileSelector
            label="Attachments"
            multiple
            onFilesSelected={(files) => console.log('Selected files:', files)}
          />
        </SubSection>

        <SubSection title="Rich Text Editor (Placeholder)">
          <RichTextEditor label="Notes" placeholder="Enter notes..." />
        </SubSection>
      </Section>

      {/* Display Components */}
      <Section title="Display Components">
        <SubSection title="Spinner">
          <div className="slds-grid slds-grid_pull-padded slds-wrap slds-grid_vertical-align-center">
            <div className="slds-p-horizontal_medium" style={{ position: 'relative', height: '30px', width: '30px' }}>
              <Spinner size="x-small" />
            </div>
            <div className="slds-p-horizontal_medium" style={{ position: 'relative', height: '40px', width: '40px' }}>
              <Spinner size="small" />
            </div>
            <div className="slds-p-horizontal_medium" style={{ position: 'relative', height: '60px', width: '60px' }}>
              <Spinner size="medium" />
            </div>
          </div>
        </SubSection>

        <SubSection title="Progress Bar">
          <div className="slds-m-bottom_small">
            <ProgressBar value={25} />
          </div>
          <div className="slds-m-bottom_small">
            <ProgressBar value={50} />
          </div>
          <div className="slds-m-bottom_small">
            <ProgressBar value={75} />
          </div>
        </SubSection>

        <SubSection title="Progress Ring">
          <div className="slds-grid slds-grid_pull-padded slds-wrap">
            <div className="slds-p-horizontal_medium"><ProgressRing value={25} /></div>
            <div className="slds-p-horizontal_medium"><ProgressRing value={50} /></div>
            <div className="slds-p-horizontal_medium"><ProgressRing value={75} /></div>
            <div className="slds-p-horizontal_medium"><ProgressRing value={100} status="complete" /></div>
          </div>
        </SubSection>

        <SubSection title="Progress Indicator">
          <ProgressIndicator
            steps={[
              { label: 'Step 1' },
              { label: 'Step 2' },
              { label: 'Step 3' },
              { label: 'Step 4' },
            ]}
            currentStep={2}
          />
        </SubSection>

        <SubSection title="Breadcrumbs">
          <Breadcrumbs
            items={[
              { label: 'Home', onClick: () => {} },
              { label: 'Accounts', onClick: () => {} },
              { label: 'Acme Corp' },
            ]}
          />
        </SubSection>

        <SubSection title="Tooltip">
          <Tooltip content="This is helpful tooltip text">
            <Button variant="neutral">Hover me</Button>
          </Tooltip>
        </SubSection>

        <SubSection title="Toast">
          <Button variant="neutral" onClick={() => setShowToast(true)}>Show Toast</Button>
          {showToast && (
            <ToastContainer>
              <Toast
                title="Success!"
                message="Your changes have been saved."
                variant="success"
                onClose={() => setShowToast(false)}
                duration={3000}
              />
            </ToastContainer>
          )}
        </SubSection>

        <SubSection title="Prompt">
          <Button variant="neutral" onClick={() => setPromptOpen(true)}>Show Prompt</Button>
          <Prompt
            isOpen={promptOpen}
            onClose={() => setPromptOpen(false)}
            title="Delete Record?"
            message="Are you sure you want to delete this record? This action cannot be undone."
            theme="error"
            actionLabel="Delete"
          />
        </SubSection>

        <SubSection title="Dynamic Icon">
          <div className="slds-grid slds-grid_pull-padded slds-wrap slds-grid_vertical-align-center">
            <div className="slds-p-horizontal_medium">
              <span className="slds-m-right_x-small">Waffle:</span>
              <DynamicIcon type="waffle" />
            </div>
            <div className="slds-p-horizontal_medium">
              <span className="slds-m-right_x-small">EQ:</span>
              <DynamicIcon type="eq" />
            </div>
            <div className="slds-p-horizontal_medium">
              <span className="slds-m-right_x-small">Strength:</span>
              <DynamicIcon type="strength" />
            </div>
          </div>
        </SubSection>
      </Section>

      {/* Button Variants */}
      <Section title="Button Variants">
        <SubSection title="Button Group">
          <ButtonGroup>
            <Button variant="neutral">Refresh</Button>
            <Button variant="neutral">Edit</Button>
            <Button variant="neutral">Save</Button>
          </ButtonGroup>
        </SubSection>

        <SubSection title="Button Icon">
          <div className="slds-grid slds-grid_pull-padded slds-wrap slds-grid_vertical-align-center">
            <div className="slds-p-horizontal_small">
              <ButtonIcon iconName="settings" assistiveText="Settings" variant="border" />
            </div>
            <div className="slds-p-horizontal_small">
              <ButtonIcon iconName="edit" assistiveText="Edit" variant="border-filled" />
            </div>
            <div className="slds-p-horizontal_small">
              <ButtonIcon iconName="delete" assistiveText="Delete" variant="border" />
            </div>
            <div className="slds-p-horizontal_small">
              <ButtonIcon iconName="download" assistiveText="Download" variant="container" />
            </div>
          </div>
        </SubSection>
      </Section>

      {/* Navigation Components */}
      <Section title="Navigation Components">
        <SubSection title="Menu">
          <Menu
            trigger={<Button variant="neutral" iconName="down" iconPosition="right">Actions</Button>}
            items={[
              { label: 'Edit', value: 'edit', iconName: 'edit' },
              { label: 'Clone', value: 'clone', iconName: 'copy' },
              { label: 'Delete', value: 'delete', iconName: 'delete', divider: true },
            ]}
            onSelect={(value) => console.log('Selected:', value)}
          />
        </SubSection>

        <SubSection title="Tabs">
          <Tabs
            tabs={[
              { id: 'tab1', label: 'Details', content: <p className="slds-p-around_medium">Details content here</p> },
              { id: 'tab2', label: 'Activity', content: <p className="slds-p-around_medium">Activity content here</p> },
              { id: 'tab3', label: 'Related', content: <p className="slds-p-around_medium">Related content here</p> },
            ]}
          />
        </SubSection>

        <SubSection title="Scoped Tabs">
          <ScopedTabs
            tabs={[
              { id: 'scope1', label: 'All', content: <p className="slds-p-around_medium">All items</p> },
              { id: 'scope2', label: 'Open', content: <p className="slds-p-around_medium">Open items</p> },
              { id: 'scope3', label: 'Closed', content: <p className="slds-p-around_medium">Closed items</p> },
            ]}
          />
        </SubSection>

        <div className="slds-grid slds-wrap">
          <div className="slds-col slds-size_1-of-1 slds-medium-size_1-of-2 slds-p-right_medium">
            <SubSection title="Vertical Navigation">
              <VerticalNavigation
                sections={[
                  {
                    id: 'reports',
                    label: 'Reports',
                    items: [
                      { id: 'recent', label: 'Recent', iconName: 'clock' },
                      { id: 'created', label: 'Created by Me', iconName: 'user' },
                      { id: 'shared', label: 'Shared with Me', iconName: 'share', badge: 3 },
                    ],
                  },
                  {
                    id: 'folders',
                    label: 'Folders',
                    items: [
                      { id: 'all', label: 'All Folders', iconName: 'open_folder' },
                      { id: 'private', label: 'Private Folders', iconName: 'lock' },
                    ],
                  },
                ]}
                selectedItem="recent"
              />
            </SubSection>
          </div>

          <div className="slds-col slds-size_1-of-1 slds-medium-size_1-of-2">
            <SubSection title="Tree">
              <Tree
                items={[
                  {
                    id: '1',
                    label: 'Western Region',
                    iconName: 'chevronright',
                    children: [
                      { id: '1-1', label: 'California' },
                      { id: '1-2', label: 'Oregon' },
                      { id: '1-3', label: 'Washington' },
                    ],
                  },
                  {
                    id: '2',
                    label: 'Eastern Region',
                    iconName: 'chevronright',
                    children: [
                      { id: '2-1', label: 'New York' },
                      { id: '2-2', label: 'New Jersey' },
                    ],
                  },
                ]}
                defaultExpanded={['1']}
              />
            </SubSection>
          </div>
        </div>

        <SubSection title="Accordion">
          <Accordion
            sections={[
              {
                id: 'section1',
                title: 'Account Details',
                content: <p className="slds-p-around_medium">Account information content here</p>,
              },
              {
                id: 'section2',
                title: 'Contact Information',
                content: <p className="slds-p-around_medium">Contact details content here</p>,
              },
              {
                id: 'section3',
                title: 'Billing Address',
                content: <p className="slds-p-around_medium">Billing address content here</p>,
              },
            ]}
            defaultOpen={['section1']}
          />
        </SubSection>
      </Section>

      {/* Complex Components */}
      <Section title="Complex Components">
        <SubSection title="Carousel">
          <Carousel
            panels={[
              {
                id: 'panel1',
                header: 'Welcome',
                content: <p>Welcome to the Salesforce Lightning Design System</p>,
              },
              {
                id: 'panel2',
                header: 'Components',
                content: <p>Explore our comprehensive component library</p>,
              },
              {
                id: 'panel3',
                header: 'Get Started',
                content: <p>Start building beautiful applications today</p>,
              },
            ]}
          />
        </SubSection>

        <SubSection title="Tree Grid">
          <TreeGrid
            columns={[
              { key: 'name', label: 'Name', width: '40%' },
              { key: 'type', label: 'Type', width: '30%' },
              { key: 'amount', label: 'Amount', width: '30%' },
            ]}
            rows={[
              {
                id: '1',
                cells: { name: 'Q1 Sales', type: 'Folder', amount: '$100,000' },
                children: [
                  { id: '1-1', cells: { name: 'January', type: 'Report', amount: '$30,000' } },
                  { id: '1-2', cells: { name: 'February', type: 'Report', amount: '$35,000' } },
                  { id: '1-3', cells: { name: 'March', type: 'Report', amount: '$35,000' } },
                ],
              },
              {
                id: '2',
                cells: { name: 'Q2 Sales', type: 'Folder', amount: '$120,000' },
                children: [
                  { id: '2-1', cells: { name: 'April', type: 'Report', amount: '$40,000' } },
                  { id: '2-2', cells: { name: 'May', type: 'Report', amount: '$40,000' } },
                ],
              },
            ]}
            defaultExpanded={['1']}
          />
        </SubSection>

        <SubSection title="Map (Placeholder)">
          <Map
            markers={[
              { location: { latitude: 37.7749, longitude: -122.4194 }, title: 'San Francisco' },
              { location: { latitude: 34.0522, longitude: -118.2437 }, title: 'Los Angeles' },
            ]}
            height="300px"
          />
        </SubSection>
      </Section>
    </div>
  )
}
