// Minimal stand-in for the HOOPS WebViewer, providing only what the model tree reads.
export function createFakeWebViewer(): Communicator.WebViewer {
  const viewer: Communicator.WebViewer = Object.create(Communicator.WebViewer.prototype);
  const model: Communicator.Model = Object.create(Communicator.Model.prototype);
  model.getAbsoluteRootNode = () => 1;
  model.getNodeType = () => Communicator.NodeType.Part;
  model.getNodeName = () => 'Test part';
  model.getNodeChildren = () => [];
  Object.defineProperty(viewer, 'model', { value: model });
  viewer.setCallbacks = () => undefined;
  return viewer;
}
