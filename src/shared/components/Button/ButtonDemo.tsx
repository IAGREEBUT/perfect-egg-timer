import { Button } from '@/shared/components/Button/Button';

export default function ButtonDemo() {
  const variants = ['contained', 'outlined', 'text'] as const;
  const sizes = ['small', 'medium', 'large'] as const;
  const colors = [
    'primary',
    'secondary',
    'error',
    'warning',
    'info',
    'success',
    'inherit',
  ] as const;

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-6xl mx-auto space-y-12">
        {/* Header */}
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold text-gray-900">
            Material-UI Button Demo
          </h1>
          <p className="text-lg text-gray-600">
            Comprehensive showcase of all button variants, sizes, and colors
          </p>
        </div>
        {/* Size Variants */}
        <section className="space-y-6">
          <h2 className="text-2xl font-semibold text-gray-800 border-b-2 border-blue-500 pb-2">
            Size Variants
          </h2>
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <div className="flex items-center gap-6">
              {sizes.map(size => (
                <div key={size} className="text-center space-y-2">
                  <Button variant="outlined" color="primary" size={size}>
                    {size.charAt(0).toUpperCase() + size.slice(1)} Button
                  </Button>
                  <p className="text-sm text-gray-500 capitalize">{size}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Color Variants */}
        <section className="space-y-6">
          <h2 className="text-2xl font-semibold text-gray-800 border-b-2 border-blue-500 pb-2">
            Color Variants
          </h2>
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {colors.map(color => (
                <div key={color} className="text-center space-y-2">
                  <Button variant="contained" color={color} size="medium">
                    {color.charAt(0).toUpperCase() + color.slice(1)}
                  </Button>
                  <p className="text-sm text-gray-500 capitalize">{color}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Variant Types */}
        <section className="space-y-6">
          <h2 className="text-2xl font-semibold text-gray-800 border-b-2 border-blue-500 pb-2">
            Variant Types
          </h2>
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <div className="space-y-8">
              {variants.map(variant => (
                <div key={variant} className="space-y-4">
                  <h3 className="text-lg font-medium text-gray-700 capitalize">
                    {variant} Variant
                  </h3>
                  <div className="flex flex-wrap gap-4">
                    {colors.map(color => (
                      <Button
                        key={`${variant}-${color}`}
                        variant={variant}
                        color={color}
                        size="medium"
                      >
                        {color.charAt(0).toUpperCase() + color.slice(1)}
                      </Button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Interactive Examples */}
        <section className="space-y-6">
          <h2 className="text-2xl font-semibold text-gray-800 border-b-2 border-blue-500 pb-2">
            Interactive Examples
          </h2>
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Disabled States */}
              <div className="space-y-4">
                <h3 className="text-lg font-medium text-gray-700">
                  Disabled States
                </h3>
                <div className="space-y-3">
                  <Button variant="contained" color="primary" disabled>
                    Disabled Contained
                  </Button>
                  <Button variant="outlined" color="primary" disabled>
                    Disabled Outlined
                  </Button>
                  <Button variant="text" color="primary" disabled>
                    Disabled Text
                  </Button>
                </div>
              </div>

              {/* Different Sizes with Same Color */}
              <div className="space-y-4">
                <h3 className="text-lg font-medium text-gray-700">
                  Size Comparison
                </h3>
                <div className="space-y-3">
                  <Button variant="contained" color="inherit" size="small">
                    Small Inherit
                  </Button>
                  <Button variant="outlined" color="inherit" size="medium">
                    Medium Inherit
                  </Button>
                  <Button variant="text" color="inherit" size="large">
                    Large Inherit
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Usage Examples */}
        <section className="space-y-6">
          <h2 className="text-2xl font-semibold text-gray-800 border-b-2 border-blue-500 pb-2">
            Usage Examples
          </h2>
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <div className="space-y-6">
              {/* Action Buttons */}
              <div className="space-y-4">
                <h3 className="text-lg font-medium text-gray-700">
                  Common Actions
                </h3>
                <div className="flex flex-wrap gap-4">
                  <Button variant="contained" color="primary">
                    Save Changes
                  </Button>
                  <Button variant="outlined" color="primary">
                    Cancel
                  </Button>
                  <Button variant="text" color="error">
                    Delete
                  </Button>
                  <Button variant="contained" color="success">
                    Confirm
                  </Button>
                </div>
              </div>

              {/* Form Buttons */}
              <div className="space-y-4">
                <h3 className="text-lg font-medium text-gray-700">
                  Form Actions
                </h3>
                <div className="flex flex-wrap gap-4">
                  <Button variant="contained" color="primary" size="large">
                    Submit Form
                  </Button>
                  <Button variant="outlined" color="secondary" size="large">
                    Reset Form
                  </Button>
                  <Button variant="text" color="info" size="large">
                    Save Draft
                  </Button>
                </div>
              </div>

              {/* Status Indicators */}
              <div className="space-y-4">
                <h3 className="text-lg font-medium text-gray-700">
                  Status Indicators
                </h3>
                <div className="flex flex-wrap gap-4">
                  <Button variant="contained" color="success" size="small">
                    ✓ Completed
                  </Button>
                  <Button variant="contained" color="warning" size="small">
                    ⚠ Warning
                  </Button>
                  <Button variant="contained" color="error" size="small">
                    ✗ Error
                  </Button>
                  <Button variant="contained" color="info" size="small">
                    ℹ Info
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Code Examples */}
        <section className="space-y-6">
          <h2 className="text-2xl font-semibold text-gray-800 border-b-2 border-blue-500 pb-2">
            Code Examples
          </h2>
          <div className="bg-gray-900 p-6 rounded-lg">
            <pre className="text-green-400 text-sm overflow-x-auto">
              <code>{`// Basic usage
<Button>Click me</Button>

// With variants and colors
<Button variant="contained" color="primary" size="large">
  Primary Button
</Button>

<Button variant="outlined" color="secondary">
  Secondary Button
</Button>

<Button variant="text" color="error">
  Text Button
</Button>

// Disabled state
<Button variant="contained" color="primary" disabled>
  Disabled Button
          </Button>

// Using label prop
<Button label="Custom Label" variant="contained" color="success" />`}</code>
            </pre>
          </div>
        </section>

        {/* Footer */}
        <div className="text-center py-8">
          <p className="text-gray-500">
            Material-UI Button Component • Built with Radix UI & shadcn/ui
          </p>
        </div>
      </div>
    </div>
  );
}
